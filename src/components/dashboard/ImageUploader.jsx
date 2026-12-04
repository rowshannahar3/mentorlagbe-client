"use client";
import { ImagePlus, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { Spinner } from "../ui";

/** Uploads straight to the Express API, which forwards to ImgBB. The ImgBB key never reaches the browser. */
export default function ImageUploader({ value, onChange, label = "Upload image", round = false }) {
  const input = useRef(null);
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState(false);

  async function upload(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast.error("Please choose an image file.");
    if (file.size > 5 * 1024 * 1024) return toast.error("Image must be smaller than 5 MB.");
    setBusy(true);
    try {
      const form = new FormData();
      form.append("image", file);
      const { url } = await api("/upload", { method: "POST", auth: true, form });
      onChange(url);
      toast.success("Image uploaded");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); upload(e.dataTransfer.files?.[0]); }}
        className={`relative grid place-items-center overflow-hidden border-2 border-dashed transition ${round ? "size-32 rounded-full" : "aspect-video w-full rounded-2xl"} ${drag ? "border-primary bg-tint" : "border-base-300 bg-base-200"}`}
      >
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="Uploaded preview" className="size-full object-cover" />
        ) : (
          <button type="button" onClick={() => input.current?.click()} className="flex flex-col items-center gap-2 p-4 text-sm text-muted"><ImagePlus size={26} /><span className="font-semibold">{label}</span>{!round && <span className="text-xs">Drag and drop or click. Max 5 MB</span>}</button>
        )}
        {busy && <div className="absolute inset-0 grid place-items-center bg-base-100/70"><Spinner className="text-primary" /></div>}
      </div>
      <input ref={input} type="file" accept="image/*" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} aria-label={label} />
      {value && (
        <div className="mt-2 flex gap-2"><button type="button" className="btn btn-sm btn-outline border-base-300" onClick={() => input.current?.click()}>Change</button><button type="button" className="btn btn-sm btn-ghost text-rose" onClick={() => onChange("")}><X size={14} /> Remove</button></div>
      )}
    </div>
  );
}
