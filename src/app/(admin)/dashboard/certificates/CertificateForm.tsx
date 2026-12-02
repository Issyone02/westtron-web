"use client";

import { useActionState } from "react";
import { createCertificate, updateCertificate } from "./actions";

type CertificateData = {
  id?: string;
  name?: string;
  issuer?: string;
  permitNo?: string;
  validFrom?: string;
  validTo?: string;
  fileUrl?: string;
};

export function CertificateForm({ initial }: { initial?: CertificateData }) {
  const action = initial?.id
    ? updateCertificate.bind(null, initial.id)
    : createCertificate;
  const [state, formAction, pending] = useActionState(action, { error: "" });

  return (
    <form action={formAction} className="space-y-4 max-w-2xl">
      {state?.error && (
        <p className="bg-red-50 text-red-700 text-sm p-3 rounded-lg">{state.error}</p>
      )}

      <Field label="Certificate Name *" name="name" defaultValue={initial?.name} />
      <Field label="Issuer *" name="issuer" defaultValue={initial?.issuer} />
      <Field label="Permit Number" name="permitNo" defaultValue={initial?.permitNo} />
      <Field label="File URL (Cloudinary)" name="fileUrl" defaultValue={initial?.fileUrl} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Valid From *</label>
          <input
            type="date"
            name="validFrom"
            defaultValue={initial?.validFrom}
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Valid To *</label>
          <input
            type="date"
            name="validTo"
            defaultValue={initial?.validTo}
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-800 disabled:opacity-60"
      >
        {pending ? "Saving..." : initial?.id ? "Update Certificate" : "Create Certificate"}
      </button>
    </form>
  );
}

function Field({ label, name, defaultValue }: { label: string; name: string; defaultValue?: string }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        name={name}
        defaultValue={defaultValue}
        className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}