"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Input, Select, ResultPanel } from "@/components/ui";

const finiteInput = (value: string) => value.trim() !== "" && Number.isFinite(Number(value));

// 1. Length Converter
export const LengthConverterTool: React.FC = () => {
  const [val, setVal] = useState("1");
  const [fromUnit, setFromUnit] = useState("m");

  const toMeters: Record<string, number> = {
    m: 1,
    km: 1000,
    cm: 0.01,
    mm: 0.001,
    mi: 1609.344,
    yd: 0.9144,
    ft: 0.3048,
    in: 0.0254,
  };

  const meters = Number(val) * (toMeters[fromUnit] || 1);

  const units = [
    { label: "Meters (m)", id: "m" },
    { label: "Kilometers (km)", id: "km" },
    { label: "Centimeters (cm)", id: "cm" },
    { label: "Millimeters (mm)", id: "mm" },
    { label: "Miles (mi)", id: "mi" },
    { label: "Yards (yd)", id: "yd" },
    { label: "Feet (ft)", id: "ft" },
    { label: "Inches (in)", id: "in" },
  ];

  const valid = finiteInput(val) && Number(val) >= 0 && units.every((u) => Number.isFinite(meters / toMeters[u.id]));
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <Input label="Value" type="number" value={val} onChange={(e) => setVal(e.target.value)} />
        <Select
          label="From Unit"
          value={fromUnit}
          onChange={(e) => setFromUnit(e.target.value)}
          options={units.map((u) => ({ value: u.id, label: u.label }))}
        />
      </div>

      {valid ? (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {units.map((u) => {
          const converted = (meters / toMeters[u.id]).toFixed(4);
          return (
            <div key={u.id} className="p-3 rounded-[10px] bg-[var(--surface-sunk)] border border-[var(--line)]">
              <span className="block font-mono text-lg font-bold text-[var(--ink)]" data-testid={`unit-${u.id}`}>{converted}</span>
              <span className="text-xs text-[var(--ink-soft)]">{u.label}</span>
            </div>
          );
        })}
      </div>
      ) : <p role="alert">Enter a finite, non-negative value within the supported range.</p>}
    </div>
  );
};

// 2. Weight Converter
export const WeightConverterTool: React.FC = () => {
  const [val, setVal] = useState("1");
  const [fromUnit, setFromUnit] = useState("kg");

  const toKg: Record<string, number> = {
    kg: 1,
    g: 0.001,
    mg: 0.000001,
    lb: 0.45359237,
    oz: 0.028349523125,
  };

  const kg = Number(val) * (toKg[fromUnit] || 1);

  const units = [
    { label: "Kilograms (kg)", id: "kg" },
    { label: "Grams (g)", id: "g" },
    { label: "Milligrams (mg)", id: "mg" },
    { label: "Pounds (lb)", id: "lb" },
    { label: "Ounces (oz)", id: "oz" },
  ];

  const valid = finiteInput(val) && Number(val) >= 0 && units.every((u) => Number.isFinite(kg / toKg[u.id]));
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <Input label="Value" type="number" value={val} onChange={(e) => setVal(e.target.value)} />
        <Select
          label="From Unit"
          value={fromUnit}
          onChange={(e) => setFromUnit(e.target.value)}
          options={units.map((u) => ({ value: u.id, label: u.label }))}
        />
      </div>

      {valid ? (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {units.map((u) => {
          const converted = (kg / toKg[u.id]).toFixed(4);
          return (
            <div key={u.id} className="p-3 rounded-[10px] bg-[var(--surface-sunk)] border border-[var(--line)]">
              <span className="block font-mono text-lg font-bold text-[var(--ink)]" data-testid={`unit-${u.id}`}>{converted}</span>
              <span className="text-xs text-[var(--ink-soft)]">{u.label}</span>
            </div>
          );
        })}
      </div>
      ) : <p role="alert">Enter a finite, non-negative value within the supported range.</p>}
    </div>
  );
};

// 3. Temperature Converter
export const TemperatureConverterTool: React.FC = () => {
  const [val, setVal] = useState("25");
  const [fromUnit, setFromUnit] = useState("c");

  const input = Number(val);
  const celsius = fromUnit === "f" ? ((input - 32) * 5) / 9 : fromUnit === "k" ? input - 273.15 : input;
  const fahrenheit = (celsius * 9) / 5 + 32;
  const kelvin = celsius + 273.15;

  const units = [
    { label: "Celsius (°C)", id: "c" },
    { label: "Fahrenheit (°F)", id: "f" },
    { label: "Kelvin (K)", id: "k" },
  ];

  const valid = finiteInput(val) && celsius >= -273.15 && [celsius, fahrenheit, kelvin].every(Number.isFinite);
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <Input label="Temperature" type="number" value={val} onChange={(e) => setVal(e.target.value)} />
        <Select
          label="From Unit"
          value={fromUnit}
          onChange={(e) => setFromUnit(e.target.value)}
          options={units.map((u) => ({ value: u.id, label: u.label }))}
        />
      </div>

      {valid ? (
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="p-4 rounded-[10px] bg-[var(--surface-sunk)] border border-[var(--line)]">
          <span className="block font-mono text-2xl font-bold text-[var(--accent)]">{celsius.toFixed(1)}°C</span>
          <span className="text-xs text-[var(--ink-soft)]">Celsius</span>
        </div>
        <div className="p-4 rounded-[10px] bg-[var(--surface-sunk)] border border-[var(--line)]">
          <span className="block font-mono text-2xl font-bold text-[var(--ink)]" data-testid="fahrenheit">{fahrenheit.toFixed(1)}°F</span>
          <span className="text-xs text-[var(--ink-soft)]">Fahrenheit</span>
        </div>
        <div className="p-4 rounded-[10px] bg-[var(--surface-sunk)] border border-[var(--line)]">
          <span className="block font-mono text-2xl font-bold text-[var(--focus)]" data-testid="kelvin">{kelvin.toFixed(2)}K</span>
          <span className="text-xs text-[var(--ink-soft)]">Kelvin</span>
        </div>
      </div>
      ) : <p role="alert">Enter a finite temperature at or above absolute zero (-273.15°C).</p>}
    </div>
  );
};

// 4. Binary Converter
type DataFormat = "text" | "binary" | "hex" | "decimal";

const dataFormats: { label: string; id: DataFormat }[] = [
  { label: "Text", id: "text" },
  { label: "Binary (Base 2)", id: "binary" },
  { label: "Hexadecimal (Base 16)", id: "hex" },
  { label: "Decimal (Base 10)", id: "decimal" },
];

// Converts between text (as UTF-8 bytes), binary, hex and a whole decimal
// number. Returns either the converted output or a user-facing error.
function convertDataFormat(input: string, from: DataFormat, to: DataFormat): { output: string; error?: string } {
  const trimmed = input.trim();
  if (!trimmed) return { output: "" };

  // Decimal input is a single whole number, not a byte sequence.
  if (from === "decimal") {
    if (!/^\d+$/.test(trimmed)) return { output: "", error: "Enter a whole decimal number (digits 0-9 only)." };
    const value = BigInt(trimmed);
    if (to === "decimal") return { output: value.toString(10) };
    if (to === "binary") return { output: value.toString(2) };
    if (to === "hex") return { output: value.toString(16).toUpperCase() };
    if (value > BigInt(0x10ffff)) return { output: "", error: "That number is too large to show as a single character. Convert it to binary or hex instead." };
    return { output: String.fromCodePoint(Number(value)) };
  }

  // Parse the input into bytes for text, binary and hex sources.
  let bytes: Uint8Array;
  if (from === "text") {
    bytes = new TextEncoder().encode(input);
  } else if (from === "binary") {
    const bits = input.replace(/\s+/g, "");
    if (!/^[01]+$/.test(bits)) return { output: "", error: "Binary input may contain only 0s and 1s." };
    if (to === "decimal") return { output: BigInt(`0b${bits}`).toString(10) };
    if (bits.length % 8 !== 0) return { output: "", error: "Binary input must be in complete 8-bit groups to convert to text or hex." };
    bytes = new Uint8Array(bits.match(/.{8}/g)!.map((group) => parseInt(group, 2)));
  } else {
    const digits = input.replace(/\s+/g, "");
    if (!/^[0-9a-fA-F]+$/.test(digits)) return { output: "", error: "Hex input may contain only the digits 0-9 and letters A-F." };
    if (to === "decimal") return { output: BigInt(`0x${digits}`).toString(10) };
    if (digits.length % 2 !== 0) return { output: "", error: "Hex input must have an even number of digits (two per byte)." };
    bytes = new Uint8Array(digits.match(/.{2}/g)!.map((pair) => parseInt(pair, 16)));
  }

  if (to === "text") {
    try {
      return { output: new TextDecoder("utf-8", { fatal: true }).decode(bytes) };
    } catch {
      return { output: "", error: "Those bytes are not valid UTF-8 text." };
    }
  }
  if (to === "binary") return { output: Array.from(bytes, (byte) => byte.toString(2).padStart(8, "0")).join(" ") };
  if (to === "hex") return { output: Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(" ") };
  const hexValue = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return { output: hexValue ? BigInt(`0x${hexValue}`).toString(10) : "0" };
}

// --- Roman numeral helpers (shared by the converter, the date mode and
// the step-by-step breakdown) ---

function numberToRoman(n: number): string {
  if (n < 1 || n > 3999) return "Enter number between 1 and 3999";
  const lookup: Record<string, number> = {
    M: 1000,
    CM: 900,
    D: 500,
    CD: 400,
    C: 100,
    XC: 90,
    L: 50,
    XL: 40,
    X: 10,
    IX: 9,
    V: 5,
    IV: 4,
    I: 1,
  };
  let roman = "";
  for (const i in lookup) {
    while (n >= lookup[i]) {
      roman += i;
      n -= lookup[i];
    }
  }
  return roman;
}

// Strict standard-form validation: rejects things like "IIII", "ABC" or
// "MMMM" instead of silently returning a wrong number.
function romanToNumber(value: string): number | null {
  const normalized = value.trim().toUpperCase();
  if (!normalized || !/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(normalized)) return null;
  const values: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < normalized.length; i++) {
    const current = values[normalized[i]];
    const next = values[normalized[i + 1]] ?? 0;
    total += current < next ? -current : current;
  }
  return total;
}

// Splits a number into its place-value parts with the Roman form of each,
// e.g. 2026 -> [{ value: 2000, roman: "MM" }, { value: 20, roman: "XX" },
// { value: 6, roman: "VI" }], so the page can show
// "2026 = 2000 + 20 + 6 = MM + XX + VI = MMXXVI".
function romanBreakdown(n: number): { value: number; roman: string }[] {
  if (!Number.isInteger(n) || n < 1 || n > 3999) return [];
  const parts: { value: number; roman: string }[] = [];
  let place = 1;
  let rest = n;
  while (rest > 0) {
    const digit = rest % 10;
    if (digit > 0) {
      const value = digit * place;
      parts.unshift({ value, roman: numberToRoman(value) });
    }
    rest = Math.floor(rest / 10);
    place *= 10;
  }
  return parts;
}

type RomanDateOrder = "dmy" | "mdy";

// Converts a calendar date to Roman numerals part by part, e.g.
// 12 Dec 2026 -> "XII · XII · MMXXVI". Returns an error for impossible
// dates (31 February, month 13, year outside 1-3999, ...).
function convertRomanDate(
  day: number,
  month: number,
  year: number,
  order: RomanDateOrder,
  separator: string,
): { output: string; error?: string } {
  if (![day, month, year].every((v) => Number.isInteger(v))) {
    return { output: "", error: "Enter the day, month and year as whole numbers." };
  }
  if (year < 1 || year > 3999) return { output: "", error: "Enter a year from 1 to 3999." };
  if (month < 1 || month > 12) return { output: "", error: "Enter a month from 1 to 12." };
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
  if (day < 1 || day > daysInMonth) {
    return { output: "", error: `That month has ${daysInMonth} days in ${year} — check the day.` };
  }
  const parts =
    order === "dmy"
      ? [numberToRoman(day), numberToRoman(month), numberToRoman(year)]
      : [numberToRoman(month), numberToRoman(day), numberToRoman(year)];
  return { output: parts.join(` ${separator} `) };
}

// --- Shared reference-section pieces (light theme, existing tokens) ---

const refHeading = "font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink)]";
const refText = "mt-2 text-sm leading-relaxed text-[var(--ink-soft)]";
const refTableWrap = "mt-4 overflow-x-auto rounded-[10px] border border-[var(--line)]";
const refTable = "w-full border-collapse text-sm";
const refTh = "bg-[var(--surface-sunk)] px-3 py-2 text-left font-semibold text-[var(--ink)]";
const refTd = "border-t border-[var(--line)] px-3 py-2 text-[var(--ink-soft)]";
const refMono = "font-mono font-semibold text-[var(--ink)]";

const PairsWellWith: React.FC<{ links: { href: string; label: string }[] }> = ({ links }) => (
  <p className={refText}>
    Pairs well with:{" "}
    {links.map((link, idx) => (
      <React.Fragment key={link.href}>
        {idx > 0 && " · "}
        <Link href={link.href} className="font-medium text-[var(--accent)] hover:underline">
          {link.label}
        </Link>
      </React.Fragment>
    ))}
  </p>
);

export const BinaryConverterTool: React.FC = () => {
  const [text, setText] = useState("Hello");
  const [fromFormat, setFromFormat] = useState<DataFormat>("text");
  const [toFormat, setToFormat] = useState<DataFormat>("binary");

  const { output, error } = convertDataFormat(text, fromFormat, toFormat);
  const toLabel = dataFormats.find((f) => f.id === toFormat)?.label ?? "Output";

  // Reference tables (values generated from the same rules the converter
  // uses, so the tables can never disagree with the tool).
  const decimalRows = Array.from({ length: 33 }, (_, n) => ({
    decimal: n,
    binary: n.toString(2),
    hex: n.toString(16).toUpperCase().padStart(2, "0"),
  }));
  const asciiRows = [
    ..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
  ].map((char) => ({
    char,
    decimal: char.charCodeAt(0),
    binary: char.charCodeAt(0).toString(2).padStart(8, "0"),
  }));

  return (
    <div className="space-y-6">
      <Input label="Input Value" value={text} onChange={(e) => setText(e.target.value)} />

      <div className="grid sm:grid-cols-2 gap-4">
        <Select
          label="From Format"
          value={fromFormat}
          onChange={(e) => setFromFormat(e.target.value as DataFormat)}
          options={dataFormats.map((f) => ({ value: f.id, label: f.label }))}
        />
        <Select
          label="To Format"
          value={toFormat}
          onChange={(e) => setToFormat(e.target.value as DataFormat)}
          options={dataFormats.map((f) => ({ value: f.id, label: f.label }))}
        />
      </div>

      {fromFormat === "text" && <p>Text is encoded as UTF-8 bytes; each binary group is exactly eight bits.</p>}
      {error ? (
        <p role="alert">{error}</p>
      ) : (
        <ResultPanel title={toLabel} status="live" copyValue={output}>
          <pre className="font-mono text-xs break-all whitespace-pre-wrap">{output}</pre>
        </ResultPanel>
      )}

      <section aria-label="Binary conversion examples and tables" className="space-y-8 pt-2">
        <div>
          <h2 className={refHeading}>Worked examples</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--ink-soft)]">
            <li>
              <strong className={refMono}>10 in binary = 1010</strong> — 10 is one eight plus one two (8 + 2), so the
              8s and 2s places are 1 and the 4s and 1s places are 0.
            </li>
            <li>
              <strong className={refMono}>255 in binary = 11111111</strong> — 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1, every
              place filled. That is why 255 is the largest value one byte (8 bits) can hold.
            </li>
            <li>
              <strong className={refMono}>Binary 1010 = 10</strong> — read the places left to right: 8 + 0 + 2 + 0 = 10.
              To convert any binary number back to decimal, add up the place values where the digit is 1.
            </li>
          </ul>
        </div>

        <div>
          <h2 className={refHeading}>Powers of two</h2>
          <p className={refText}>
            Every binary place is worth double the one to its right. These nine values build any number up to 511.
          </p>
          <div className={refTableWrap}>
            <table className={refTable}>
              <caption className="sr-only">Powers of two from 2 to the power 0 up to 2 to the power 8</caption>
              <thead>
                <tr>
                  <th scope="col" className={refTh}>Power</th>
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((p) => (
                    <th key={p} scope="col" className={refTh}>2<sup>{p}</sup></th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className={refTd}>Value</th>
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((p) => (
                    <td key={p} className={`${refTd} ${refMono}`}>{2 ** p}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className={refHeading}>Decimal, binary and hex table (0–32)</h2>
          <p className={refText}>
            The same value written three ways. Hexadecimal is the compact form of binary — four bits become one hex
            digit — which is why it shows up in colour codes, memory addresses and data dumps.
          </p>
          <div className={refTableWrap}>
            <table className={refTable}>
              <caption className="sr-only">Decimal numbers 0 to 32 with their binary and hexadecimal equivalents</caption>
              <thead>
                <tr>
                  <th scope="col" className={refTh}>Decimal</th>
                  <th scope="col" className={refTh}>Binary</th>
                  <th scope="col" className={refTh}>Hex</th>
                </tr>
              </thead>
              <tbody>
                {decimalRows.map((row) => (
                  <tr key={row.decimal}>
                    <td className={refTd}>{row.decimal}</td>
                    <td className={`${refTd} ${refMono}`}>{row.binary}</td>
                    <td className={`${refTd} ${refMono}`}>{row.hex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className={refHeading}>ASCII table — letters and digits in binary</h2>
          <p className={refText}>
            Text becomes binary through character codes: each letter and digit has an ASCII number, and that number
            written in binary is the bit pattern. A is 65, which is 01000001.
          </p>
          <div className={refTableWrap}>
            <table className={refTable}>
              <caption className="sr-only">ASCII codes for A to Z, a to z and 0 to 9 in decimal and binary</caption>
              <thead>
                <tr>
                  <th scope="col" className={refTh}>Character</th>
                  <th scope="col" className={refTh}>Decimal</th>
                  <th scope="col" className={refTh}>Binary</th>
                </tr>
              </thead>
              <tbody>
                {asciiRows.map((row) => (
                  <tr key={row.char}>
                    <td className={`${refTd} ${refMono}`}>{row.char}</td>
                    <td className={refTd}>{row.decimal}</td>
                    <td className={`${refTd} ${refMono}`}>{row.binary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <PairsWellWith
          links={[
            { href: "/tools/base64-encoder", label: "Base64 Encoder" },
            { href: "/tools/sha256-generator", label: "SHA256 Generator" },
            { href: "/tools/hash-generator", label: "Hash Generator" },
          ]}
        />
      </section>
    </div>
  );
};

// 5. Roman Numeral Converter
export const RomanNumeralConverterTool: React.FC = () => {
  const [num, setNum] = useState("2026");
  const [direction, setDirection] = useState("toRoman");
  const [day, setDay] = useState("12");
  const [month, setMonth] = useState("12");
  const [year, setYear] = useState("2026");
  const [dateOrder, setDateOrder] = useState<RomanDateOrder>("dmy");
  const [separator, setSeparator] = useState("·");

  const valid = direction === "toRoman"
    ? finiteInput(num) && Number.isInteger(Number(num)) && Number(num) >= 1 && Number(num) <= 3999
    : direction === "toNumber"
      ? num.trim() !== "" && romanToNumber(num) !== null
      : false;
  const roman = direction === "toRoman" && valid ? numberToRoman(Number(num)) : "";
  const number = direction === "toNumber" && valid ? String(romanToNumber(num)) : "";
  const breakdown =
    direction === "toRoman" && valid
      ? romanBreakdown(Number(num))
      : direction === "toNumber" && valid
        ? romanBreakdown(Number(number))
        : [];
  const dateResult =
    direction === "date" ? convertRomanDate(Number(day), Number(month), Number(year), dateOrder, separator) : null;

  // Reference tables (generated with the same conversion the tool uses).
  const chartRows = Array.from({ length: 25 }, (_, i) => [i + 1, i + 26, i + 51, i + 76]);
  const yearRows = [1900, 1945, 1969, 1980, 1990, 1999, 2000, 2010, 2020, 2024, 2025, 2026, 2027, 2030];

  return (
    <div className="space-y-6">
      <Select
        label="Direction"
        value={direction}
        onChange={(e) => setDirection(e.target.value)}
        options={[
          { value: "toRoman", label: "Number → Roman Numeral" },
          { value: "toNumber", label: "Roman Numeral → Number" },
          { value: "date", label: "Date → Roman Numerals" },
        ]}
      />
      {direction === "toRoman" ? (
        <Input label="Integer (1 - 3999)" type="number" min={1} max={3999} value={num} onChange={(e) => setNum(e.target.value)} />
      ) : direction === "toNumber" ? (
        <Input label="Roman Numeral (e.g. MMXXVI)" value={num} onChange={(e) => setNum(e.target.value)} />
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <Input label="Day" type="number" min={1} max={31} value={day} onChange={(e) => setDay(e.target.value)} />
            <Input label="Month" type="number" min={1} max={12} value={month} onChange={(e) => setMonth(e.target.value)} />
            <Input label="Year" type="number" min={1} max={3999} value={year} onChange={(e) => setYear(e.target.value)} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Select
              label="Date Order"
              value={dateOrder}
              onChange={(e) => setDateOrder(e.target.value as RomanDateOrder)}
              options={[
                { value: "dmy", label: "Day · Month · Year" },
                { value: "mdy", label: "Month · Day · Year" },
              ]}
            />
            <Select
              label="Separator"
              value={separator}
              onChange={(e) => setSeparator(e.target.value)}
              options={[
                { value: "·", label: "· (middle dot)" },
                { value: ".", label: ". (dot)" },
                { value: "/", label: "/ (slash)" },
                { value: "-", label: "- (hyphen)" },
              ]}
            />
          </div>
        </div>
      )}

      {direction === "date" ? (
        dateResult && !dateResult.error ? (
          <ResultPanel title="Date in Roman Numerals" status="live" copyValue={dateResult.output}>
            <span className="font-mono text-4xl font-bold tracking-widest text-[var(--accent)]">{dateResult.output}</span>
          </ResultPanel>
        ) : (
          <p role="alert">{dateResult?.error ?? "Enter a valid date."}</p>
        )
      ) : valid ? (
        direction === "toRoman" ? (
          <ResultPanel title="Roman Numeral Output" status="live" copyValue={roman}>
            <span className="font-mono text-4xl font-bold tracking-widest text-[var(--accent)]">{roman}</span>
            {breakdown.length > 1 && (
              <p className="mt-3 text-sm text-[var(--ink-soft)]">
                Step by step: {Number(num)} = {breakdown.map((p) => p.value).join(" + ")} ={" "}
                {breakdown.map((p) => p.roman).join(" + ")} = {roman}
              </p>
            )}
          </ResultPanel>
        ) : (
          <ResultPanel title="Number Output" status="live" copyValue={number}>
            <span className="font-mono text-4xl font-bold tracking-widest text-[var(--accent)]">{number}</span>
            {breakdown.length > 1 && (
              <p className="mt-3 text-sm text-[var(--ink-soft)]">
                Step by step: {num.trim().toUpperCase()} = {breakdown.map((p) => p.roman).join(" + ")} ={" "}
                {breakdown.map((p) => p.value).join(" + ")} = {number}
              </p>
            )}
          </ResultPanel>
        )
      ) : direction === "toRoman" ? (
        <p role="alert">Enter a whole number from 1 to 3999.</p>
      ) : (
        <p role="alert">Enter a valid Roman numeral using the letters I, V, X, L, C, D and M in standard form (for example MMXXVI).</p>
      )}

      <section aria-label="Roman numeral symbols, chart and years" className="space-y-8 pt-2">
        <div>
          <h2 className={refHeading}>The seven Roman numeral symbols</h2>
          <p className={refText}>
            Every Roman numeral is built from seven letters. A smaller letter before a larger one is subtracted instead
            of added — that is why 4 is IV (5 − 1) and 9 is IX (10 − 1), not IIII and VIIII.
          </p>
          <div className={refTableWrap}>
            <table className={refTable}>
              <caption className="sr-only">Roman numeral symbols and their values, plus the subtractive pairs</caption>
              <thead>
                <tr>
                  <th scope="col" className={refTh}>Symbol</th>
                  {["I", "V", "X", "L", "C", "D", "M"].map((s) => (
                    <th key={s} scope="col" className={refTh}>{s}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className={refTd}>Value</th>
                  {[1, 5, 10, 50, 100, 500, 1000].map((v) => (
                    <td key={v} className={`${refTd} ${refMono}`}>{v.toLocaleString("en-US")}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className={refTd}>Subtractive pair</th>
                  <td className={`${refTd} ${refMono}`} colSpan={7}>
                    IV = 4 · IX = 9 · XL = 40 · XC = 90 · CD = 400 · CM = 900
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className={refHeading}>Roman numerals chart 1–100</h2>
          <div className={refTableWrap}>
            <table className={refTable}>
              <caption className="sr-only">Roman numerals for the numbers 1 to 100</caption>
              <thead>
                <tr>
                  {[0, 1, 2, 3].map((col) => (
                    <React.Fragment key={col}>
                      <th scope="col" className={refTh}>Number</th>
                      <th scope="col" className={refTh}>Roman</th>
                    </React.Fragment>
                  ))}
                </tr>
              </thead>
              <tbody>
                {chartRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((n) => (
                      <React.Fragment key={n}>
                        <td className={refTd}>{n}</td>
                        <td className={`${refTd} ${refMono}`}>{numberToRoman(n)}</td>
                      </React.Fragment>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className={refHeading}>Years in Roman numerals</h2>
          <p className={refText}>
            Years are the most common Roman numerals people look up — for tattoos, invitations, building dates and film
            credits. 2026 is MMXXVI and 2025 is MMXXV.
          </p>
          <div className={refTableWrap}>
            <table className={refTable}>
              <caption className="sr-only">Selected years from 1900 to 2030 written in Roman numerals</caption>
              <thead>
                <tr>
                  <th scope="col" className={refTh}>Year</th>
                  <th scope="col" className={refTh}>Roman</th>
                  <th scope="col" className={refTh}>Year</th>
                  <th scope="col" className={refTh}>Roman</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: Math.ceil(yearRows.length / 2) }, (_, i) => [
                  yearRows[i],
                  yearRows[i + Math.ceil(yearRows.length / 2)],
                ]).map(([a, b]) => (
                  <tr key={a}>
                    <td className={refTd}>{a}</td>
                    <td className={`${refTd} ${refMono}`}>{numberToRoman(a)}</td>
                    <td className={refTd}>{b}</td>
                    <td className={`${refTd} ${refMono}`}>{numberToRoman(b)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <PairsWellWith
          links={[
            { href: "/tools/binary-converter", label: "Binary Converter" },
            { href: "/tools/age-calculator", label: "Age Calculator" },
            { href: "/tools/date-calculator", label: "Date Calculator" },
          ]}
        />
      </section>
    </div>
  );
};
