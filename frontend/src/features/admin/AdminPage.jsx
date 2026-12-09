"use client";

import { useEffect, useState } from "react";

const categories = ["양식", "일식", "삼겹살", "회식", "분위기 맛집"];
const fields = [
  ["resName", "가게명", "text"], ["foodName", "음식명", "text"],
  ["tag", "해시태그", "text"], ["price", "가격", "number"],
  ["address", "주소", "text"], ["latitude", "위도", "number"],
  ["longitude", "경도", "number"], ["rating", "평점 (0~5)", "number"],
];

export default function Admin() {
  const [foods, setFoods] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  async function load() {
    setLoading(true);
    try { const response = await fetch("/api/foods"); if (!response.ok) throw new Error(); setFoods(await response.json()); setError(""); }
    catch { setError("목록을 불러오지 못했어요. 서버를 확인해 주세요."); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);
  async function submit(event) {
    event.preventDefault();
    setBusy(true); setError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    for (const key of ["image", "subImage1", "subImage2"]) {
      if (!data.get(key)?.size) data.delete(key);
    }
    try {
      const response = await fetch(editing ? `/save/update/${editing.id}` : "/save/post/test", { method: editing ? "PUT" : "POST", body: data });
      if (!response.ok) throw new Error();
      form.reset(); setEditing(null); await load();
    } catch { setError("저장하지 못했어요. 입력값과 서버 상태를 확인해 주세요."); }
    finally { setBusy(false); }
  }
  async function remove(id) {
    if (!window.confirm("이 맛집을 삭제할까요?")) return;
    setBusy(true); setError("");
    try { const response = await fetch(`/save/delete/${id}`, { method: "DELETE" }); if (!response.ok) throw new Error(); if (editing?.id === id) setEditing(null); await load(); }
    catch { setError("삭제하지 못했어요. 잠시 후 다시 시도해 주세요."); }
    finally { setBusy(false); }
  }
  return <section className="mx-auto max-w-[1200px] px-7 py-16 pb-[90px] max-sm:px-[18px] max-sm:py-12"><p className="text-[11px] font-bold tracking-[.18em] text-sage">FOODHUB MANAGEMENT</p><h1 className="text-[32px] font-bold">맛집 관리</h1><p className="text-[#6e7d74]">맛집을 등록하고 기존 정보를 수정할 수 있어요.</p>
    {error && <p className="rounded-lg bg-[#fff1eb] p-3.5 text-[#a43f20]" role="alert">{error}</p>}
    <form className="my-[30px] mb-[50px] rounded-xl border border-[#e6ebe5] bg-white p-7" onSubmit={submit} key={editing?.id ?? "new"}><h2 className="mt-0 text-xl font-bold">{editing ? `${editing.resName} 수정` : "새 맛집 등록"}</h2><div className="grid grid-cols-2 gap-[18px] max-sm:grid-cols-1">
      {fields.map(([name, label, type]) => <label className="flex flex-col gap-2 text-sm text-[#53635f]" key={name}>{label}<input className="w-full rounded-md border border-[#dce4dc] bg-white p-2.5 text-ink" name={name} type={type} defaultValue={editing?.[name] ?? ""} required min={name === "rating" || name === "price" ? 0 : undefined} max={name === "rating" ? 5 : undefined} step={name === "rating" ? "0.5" : name === "latitude" || name === "longitude" ? "any" : undefined} /></label>)}
      <label className="flex flex-col gap-2 text-sm text-[#53635f]">카테고리<select className="w-full rounded-md border border-[#dce4dc] bg-white p-2.5 text-ink" name="category" defaultValue={editing?.category || ""} required><option value="" disabled>카테고리 선택</option>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
      {[ ["image", "대표 이미지"], ["subImage1", "서브 이미지 1"], ["subImage2", "서브 이미지 2"] ].map(([name, label]) => <label className="flex flex-col gap-2 text-sm text-[#53635f]" key={name}>{label}{editing && " (변경할 때만 선택)"}<input className="w-full rounded-md border border-[#dce4dc] bg-white p-2.5 text-ink" name={name} type="file" accept="image/*" required={!editing} /></label>)}
      <label className="col-span-full flex flex-col gap-2 text-sm text-[#53635f] max-sm:col-span-1">후기<textarea className="w-full rounded-md border border-[#dce4dc] bg-white p-2.5 text-ink" name="comment" defaultValue={editing?.comment ?? ""} required rows="4" /></label>
    </div><div className="mt-5 flex gap-2"><button className="rounded-[7px] bg-gold px-[22px] py-3 font-bold text-[#183d35]" disabled={busy}>{editing ? "수정 저장" : "맛집 등록"}</button>{editing && <button type="button" className="rounded-[7px] bg-[#edf2ed] px-[22px] py-3 font-bold text-[#315d4b]" onClick={() => setEditing(null)}>취소</button>}</div></form>
    <h2 className="text-xl font-bold">등록된 맛집</h2>{loading ? <p>불러오는 중이에요.</p> : foods.length === 0 ? <p>등록된 맛집이 없어요.</p> : <ul className="m-0 list-none p-0">{foods.map((food) => <li className="my-2.5 flex items-center justify-between gap-3 rounded-lg border border-[#e6ebe5] bg-white p-[18px] max-sm:flex-col max-sm:items-start" key={food.id}><div><strong>{food.resName}</strong><p className="my-1.5 text-[13px] text-[#77877d]">{food.foodName} · {food.address}</p></div><div className="flex gap-2"><button className="rounded-[7px] bg-[#edf2ed] px-[22px] py-3 font-bold text-[#315d4b]" type="button" onClick={() => { setEditing(food); window.scrollTo({ top: 0, behavior: "smooth" }); }}>수정</button><button className="rounded-[7px] bg-[#edf2ed] px-[22px] py-3 font-bold text-[#315d4b]" type="button" disabled={busy} onClick={() => remove(food.id)}>삭제</button></div></li>)}</ul>}
  </section>;
}
