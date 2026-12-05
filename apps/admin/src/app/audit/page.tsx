"use client";

import { useFetch } from "@/lib/api";
import { ErrorNote, Table, Title } from "@/components/Shell";

interface Log { id: string; action: string; entity: string; entityId: string | null; createdAt: string; ip: string | null }

export default function Audit() {
  const { data, error } = useFetch<{ data: Log[] }>("/admin/audit-logs?limit=100");
  return (
    <>
      <Title>Audit log</Title>
      <ErrorNote message={error} />
      <Table head={["When (Dubai)", "Action", "Entity", "Id", "IP"]} rows={(data?.data ?? []).map((l) => [new Date(l.createdAt).toLocaleString("en-AE", { timeZone: "Asia/Dubai" }), l.action, l.entity, l.entityId ?? "-", l.ip ?? "-"])} empty="No activity recorded yet." />
    </>
  );
}
