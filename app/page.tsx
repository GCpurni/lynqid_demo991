
"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Upload, MessageSquare } from "lucide-react";
import { DataFrame } from "danfojs";
import * as XLSX from "xlsx";
import { Dashboard } from "@/components/dashboard";
import { db } from "@/lib/db";
import Link from "next/link";

export default function Home() {
  const [data, setData] = useState<DataFrame | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const loadData = async () => {
      const file = await db.files.toCollection().last();
      if (file) {
        const df = new DataFrame(file.data);
        setData(df);
      }
    };
    loadData();
  }, []);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const contents = e.target?.result;
        if (typeof contents === "string") {
          const workbook = XLSX.read(contents, { type: "binary" });
          const sheetName = workbook.SheetNames[0];
          const sheet = workbook.Sheets[sheetName];
          const json = XLSX.utils.sheet_to_json(sheet);
          const df = new DataFrame(json);
          setData(df);

          await db.files.clear();
          await db.files.add({ name: file.name, data: json });
        }
      };
      reader.readAsBinaryString(file);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-muted/40">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-60 flex-col border-r bg-background sm:flex">
        <div className="flex h-16 items-center border-b px-6">
          <a className="flex items-center gap-2 font-semibold" href="#">
            <span className="">LynqIQ</span>
          </a>
        </div>
        <nav className="flex-1 overflow-auto py-4">
          <ul className="grid items-start px-4 text-sm font-medium">
            <li>
              <Link
                className="flex items-center gap-3 rounded-lg bg-muted px-3 py-2 text-primary transition-all hover:text-primary"
                href="/"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                href="/ask"
              >
                <MessageSquare className="h-4 w-4" />
                Ask My Business
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-60">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <h1 className="text-lg font-semibold">Dashboard</h1>
          <div>
            <Button
              onClick={() => fileInputRef.current?.click()}
              variant="outline"
            >
              <Upload className="mr-2 h-4 w-4" />
              Upload Data
            </Button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              className="hidden"
              accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
            />
          </div>
        </header>
        <main className="flex-1 p-4 sm:px-6 sm:py-0">
          {data ? (
            <Dashboard data={data} />
          ) : (
            <div className="flex h-[calc(100vh-10rem)] items-center justify-center rounded-lg border border-dashed shadow-sm">
              <div className="flex flex-col items-center gap-1 text-center">
                <h3 className="text-2xl font-bold tracking-tight">
                  You have no data
                </h3>
                <p className="text-sm text-muted-foreground">
                  Upload a CSV or Excel file to get started.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
