"use client";
import { Suspense } from "react";
import AuthCallback from "@/components/auth-callback";
export default function AuthCallbackPage() {
  return <section className="page-hero" style={{ minHeight: "70vh" }}><div className="container" style={{ maxWidth: 520 }}><Suspense fallback={<div className="card">Validando acesso...</div>}><AuthCallback/></Suspense></div></section>;
}
