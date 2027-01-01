"""Baixa a previsão do Open-Meteo (CC BY 4.0) para as cidades do Johnny e uma grade de vento da região.
Roda no GitHub Actions a cada 3 horas e grava dados/previsao.json, que o app lê nas duas versões."""
import json, time, urllib.request, urllib.parse

CIDADES = [("bh", "Belo Horizonte", -19.92, -43.94), ("sjdr", "São João del-Rei", -21.13, -44.26)]
HORARIO = "temperature_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,cape"
DIARIO = "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_gusts_10m_max"
# grade de vento e chuva: 7 x 7 pontos cobrindo BH, São João del-Rei e arredores
LATS = [-19.3 - i * 0.5 for i in range(7)]      # -19.3 .. -22.3
LONS = [-45.6 + j * 0.47 for j in range(7)]     # -45.6 .. -42.78

def pega(params):
    u = "https://api.open-meteo.com/v1/forecast?" + urllib.parse.urlencode(params)
    for tent in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "PausaApp/1.0"}), timeout=60) as r:
                return json.load(r)
        except Exception as e:  # tenta de novo com espera
            err = e
            time.sleep(10 * (tent + 1))
    raise err

def main():
    out = {"t": int(time.time() * 1000), "fonte": "Open-Meteo.com (CC BY 4.0)", "cidades": {}, "grade": None}
    for k, nome, la, lo in CIDADES:
        j = pega({"latitude": la, "longitude": lo, "hourly": HORARIO, "daily": DIARIO, "timezone": "America/Sao_Paulo", "forecast_days": 4})
        out["cidades"][k] = {"nome": nome, "lat": la, "lon": lo, "j": {"hourly": j["hourly"], "daily": j["daily"]}}
    try:
        out["grade"] = grade()
    except Exception as e:
        out["erro_grade"] = repr(e)[:200]
    with open("dados/previsao.json", "w", encoding="utf8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))

def grade():
    pts = [(la, lo) for la in LATS for lo in LONS]
    g = pega({"latitude": ",".join(f"{a:.2f}" for a, _ in pts), "longitude": ",".join(f"{b:.2f}" for _, b in pts),
              "hourly": "wind_speed_10m,wind_direction_10m,precipitation,cape", "timezone": "America/Sao_Paulo", "forecast_days": 2})
    g = g if isinstance(g, list) else [g]
    tempos = g[0]["hourly"]["time"][::3]
    def tira(h, key):
        return [round(v, 1) if v is not None else None for v in h[key][::3]]
    return {"lats": LATS, "lons": LONS, "tempos": tempos,
                    "pontos": [{"v": tira(p["hourly"], "wind_speed_10m"), "d": tira(p["hourly"], "wind_direction_10m"),
                                "c": tira(p["hourly"], "precipitation"), "k": tira(p["hourly"], "cape")} for p in g]}

def status(ok, msg=""):
    import os
    st = {}
    if os.path.exists("dados/status.json"):
        try: st = json.load(open("dados/status.json"))
        except Exception: st = {}
    st["previsao"] = {"ok": ok, "t": int(time.time()), "msg": str(msg)[:400]}
    json.dump(st, open("dados/status.json", "w"), ensure_ascii=False)

if __name__ == "__main__":
    import os, sys, traceback
    os.makedirs("dados", exist_ok=True)
    try:
        main(); status(True)
    except Exception as e:
        status(False, repr(e) + " " + traceback.format_exc()[-300:]); sys.exit(1)
