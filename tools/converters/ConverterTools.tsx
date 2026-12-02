"use client";

import React, { useState } from "react";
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

export const BinaryConverterTool: React.FC = () => {
  const [text, setText] = useState("Hello");
  const [fromFormat, setFromFormat] = useState<DataFormat>("text");
  const [toFormat, setToFormat] = useState<DataFormat>("binary");

  const { output, error } = convertDataFormat(text, fromFormat, toFormat);
  const toLabel = dataFormats.find((f) => f.id === toFormat)?.label ?? "Output";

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
    </div>
  );
};

// 5. Roman Numeral Converter
export const RomanNumeralConverterTool: React.FC = () => {
  const [num, setNum] = useState("2026");
  const [direction, setDirection] = useState("toRoman");

  const toRoman = (n: number) => {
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
  };

  // Strict standard-form validation: rejects things like "IIII", "ABC" or
  // "MMMM" instead of silently returning a wrong number.
  const fromRoman = (value: string): number | null => {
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
  };

  const valid = direction === "toRoman"
    ? finiteInput(num) && Number.isInteger(Number(num)) && Number(num) >= 1 && Number(num) <= 3999
    : num.trim() !== "" && fromRoman(num) !== null;
  const roman = direction === "toRoman" && valid ? toRoman(Number(num)) : "";
  const number = direction === "toNumber" && valid ? String(fromRoman(num)) : "";

  return (
    <div className="space-y-6">
      <Select
        label="Direction"
        value={direction}
        onChange={(e) => setDirection(e.target.value)}
        options={[
          { value: "toRoman", label: "Number → Roman Numeral" },
          { value: "toNumber", label: "Roman Numeral → Number" },
        ]}
      />
      {direction === "toRoman" ? (
        <Input label="Integer (1 - 3999)" type="number" min={1} max={3999} value={num} onChange={(e) => setNum(e.target.value)} />
      ) : (
        <Input label="Roman Numeral (e.g. MMXXVI)" value={num} onChange={(e) => setNum(e.target.value)} />
      )}

      {valid ? (
        direction === "toRoman" ? (
          <ResultPanel title="Roman Numeral Output" status="live" copyValue={roman}>
            <span className="font-mono text-4xl font-bold tracking-widest text-[var(--accent)]">{roman}</span>
          </ResultPanel>
        ) : (
          <ResultPanel title="Number Output" status="live" copyValue={number}>
            <span className="font-mono text-4xl font-bold tracking-widest text-[var(--accent)]">{number}</span>
          </ResultPanel>
        )
      ) : direction === "toRoman" ? (
        <p role="alert">Enter a whole number from 1 to 3999.</p>
      ) : (
        <p role="alert">Enter a valid Roman numeral using the letters I, V, X, L, C, D and M in standard form (for example MMXXVI).</p>
      )}
    </div>
  );
};
