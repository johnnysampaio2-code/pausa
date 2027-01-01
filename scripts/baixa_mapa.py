"""Baixa do OpenStreetMap (ODbL) as estradas principais, rios, cidades e picos da região de BH a São João del-Rei
e grava dados/mapa.json simplificado, para o app desenhar o próprio mapa (funciona sem internet e dentro do Claude).
Dados © colaboradores do OpenStreetMap, licença ODbL. Roda no GitHub Actions (manual ou uma vez por mês)."""
import json, time, urllib.request, urllib.parse

BBOX = "-22.3,-45.6,-19.3,-42.8"
Q = f"""[out:json][timeout:240];
(way["highway"~"^(motorway|trunk|primary)$"]({BBOX});way["waterway"="river"]["name"]({BBOX}););
out tags geom qt;
node["place"~"^(city|town)$"]({BBOX});out tags qt;
node["natural"="peak"]["name"]["ele"]({BBOX});out tags qt;"""

def dp(pts, tol):
    """Douglas-Peucker em graus."""
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]
    dx, dy = b[0] - a[0], b[1] - a[1]; L = (dx * dx + dy * dy) ** 0.5 or 1e-12
    dmax, idx = 0, 0
    for i in range(1, len(pts) - 1):
        p = pts[i]; d = abs(dy * (p[0] - a[0]) - dx * (p[1] - a[1])) / L
        if d > dmax: dmax, idx = d, i
    if dmax > tol:
        return dp(pts[:idx + 1], tol)[:-1] + dp(pts[idx:], tol)
    return [a, b]

def main():
    body = urllib.parse.urlencode({"data": Q}).encode()
    for tent in range(4):
        try:
            req = urllib.request.Request("https://overpass-api.de/api/interpreter", data=body, headers={"User-Agent": "PausaApp/1.0 (app pessoal educativo)"})
            with urllib.request.urlopen(req, timeout=300) as r:
                j = json.load(r); break
        except Exception as e:
            err = e; time.sleep(60 * (tent + 1))
    else:
        raise err
    est, rios, cid, pic = [], [], [], []
    for el in j["elements"]:
        t = el.get("tags", {})
        if el["type"] == "way" and "geometry" in el:
            pts = dp([[round(g["lon"], 4), round(g["lat"], 4)] for g in el["geometry"]], 0.004)
            if "highway" in t:
                est.append({"k": t["highway"][0], "r": t.get("ref", ""), "p": pts})
            else:
                rios.append({"n": t.get("name", ""), "p": pts})
        elif el["type"] == "node" and "place" in t and t.get("name"):
            cid.append({"n": t["name"], "k": t["place"][0], "x": round(el["lon"], 4), "y": round(el["lat"], 4)})
        elif el["type"] == "node" and t.get("natural") == "peak":
            try: ele = int(float(str(t["ele"]).replace(",", ".").split()[0]))
            except Exception: continue
            pic.append({"n": t["name"], "e": ele, "x": round(el["lon"], 4), "y": round(el["lat"], 4)})
    # junta trechos de estrada com o mesmo número para reduzir o arquivo
    out = {"t": int(time.time() * 1000), "bbox": [-45.6, -22.3, -42.8, -19.3],
           "fonte": "© colaboradores do OpenStreetMap, licença ODbL (openstreetmap.org/copyright)",
           "estradas": est, "rios": rios, "cidades": cid, "picos": sorted(pic, key=lambda p: -p["e"])[:80]}
    with open("dados/mapa.json", "w", encoding="utf8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))

def status(ok, msg=""):
    import os
    st = {}
    if os.path.exists("dados/status.json"):
        try: st = json.load(open("dados/status.json"))
        except Exception: st = {}
    st["mapa"] = {"ok": ok, "t": int(time.time()), "msg": str(msg)[:400]}
    json.dump(st, open("dados/status.json", "w"), ensure_ascii=False)

if __name__ == "__main__":
    import os, sys, traceback
    os.makedirs("dados", exist_ok=True)
    try:
        main(); status(True)
    except Exception as e:
        status(False, repr(e) + " " + traceback.format_exc()[-300:]); sys.exit(1)
