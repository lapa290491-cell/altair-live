"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const TZ = "Asia/Irkutsk";
const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=52.2978&longitude=104.2964&current=temperature_2m,apparent_temperature,weather_code&timezone=Asia%2FIrkutsk";
const RATES_URL = "https://www.cbr-xml-daily.ru/daily_json.js";

type Weather = { t: number; feels: number; code: number };
type Rates = { usd: number; cny: number; eur: number };

function weatherIcon(code: number): string {
  if (code === 0) return "☀️";
  if (code <= 2) return "🌤";
  if (code === 3) return "☁️";
  if (code === 45 || code === 48) return "🌫";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "🌨";
  if (code >= 51 && code <= 67) return "🌧";
  if (code >= 80 && code <= 82) return "🌦";
  if (code >= 95) return "⛈";
  return "🌡";
}

function signed(n: number): string {
  const r = Math.round(n);
  return (r > 0 ? "+" : r < 0 ? "−" : "") + Math.abs(r) + "°";
}

const rub = (n: number) => n.toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function irkutskNow() {
  const now = new Date();
  const time = new Intl.DateTimeFormat("ru-RU", { timeZone: TZ, hour: "2-digit", minute: "2-digit" }).format(now);
  const date = new Intl.DateTimeFormat("ru-RU", { timeZone: TZ, weekday: "short", day: "numeric", month: "long" }).format(now);
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(now).split("-").map(Number);
  const today = Date.UTC(parts[0], parts[1] - 1, parts[2]);
  const ny = Date.UTC(parts[0] + 1, 0, 1);
  const days = Math.round((ny - today) / 86400000);
  return { time, date, days };
}

function daysWord(n: number): string {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "день";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "дня";
  return "дней";
}

export function LocalBar({ flash }: { flash?: { href: string; title: string } }) {
  const [clock, setClock] = useState<{ time: string; date: string; days: number } | null>(null);
  const [weather, setWeather] = useState<Weather | null>(null);
  const [rates, setRates] = useState<Rates | null>(null);

  useEffect(() => {
    const tick = () => setClock(irkutskNow());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 15000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(WEATHER_URL, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d) => {
        const c = d?.current;
        if (c && typeof c.temperature_2m === "number") setWeather({ t: c.temperature_2m, feels: c.apparent_temperature, code: c.weather_code });
      })
      .catch(() => undefined);
    fetch(RATES_URL, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d) => {
        const v = d?.Valute;
        if (v?.USD && v?.EUR && v?.CNY) setRates({ usd: v.USD.Value, eur: v.EUR.Value, cny: v.CNY.Value / (v.CNY.Nominal || 1) });
      })
      .catch(() => undefined);
    return () => ctrl.abort();
  }, []);

  return (
    <div className="loc" role="region" aria-label="Иркутск сейчас">
      <div className="wrap no-sb">
        <span className="live"><i />Иркутск сейчас</span>
        <span>
          <b suppressHydrationWarning>{clock ? clock.time : "--:--"}</b>{" "}
          <span className="m" suppressHydrationWarning>{clock ? clock.date : ""}</span>
        </span>
        {weather && (
          <>
            <span className="sp" />
            <span>
              {weatherIcon(weather.code)} <b>{signed(weather.t)}</b> <span className="m">ощущается {signed(weather.feels)}</span>
            </span>
          </>
        )}
        {rates && (
          <>
            <span className="sp" />
            <span>
              <span className="m">ЦБ:</span> <b>$ {rub(rates.usd)}</b> · <b>¥ {rub(rates.cny)}</b> · <b>€ {rub(rates.eur)}</b>
            </span>
          </>
        )}
        {clock && clock.days > 0 && clock.days < 40 && (
          <>
            <span className="sp" />
            <span>🎄 До Нового года <b>{clock.days} {daysWord(clock.days)}</b></span>
          </>
        )}
        {flash && (
          <>
            <span className="sp" />
            <Link href={flash.href}>
              <span className="m">Молния:</span> <b>{flash.title}</b>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
