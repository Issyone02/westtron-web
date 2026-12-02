"use client";

import { useActionState } from "react";
import { createService, updateService } from "./actions";

type ServiceData = {
  id?: string;
  title?: string;
  slug?: string;
  description?: string;
  icon?: string;
  sortOrder?: number;
};

export function ServiceForm({ initial }: { initial?: ServiceData }) {
  const action = initial?.id
    ? updateService.bind(null, initial.id)
    : createService;
  const [state, formAction, pending] = useActionState(action, { error: "" });

  return (
    <form action={formAction} className="space-y-4 max-w-2xl">
      {state?.error && (
        <p className="bg-red-50 text-red-700 text-sm p-3 rounded-lg">{state.error}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Title *" name="title" defaultValue={initial?.title} />
        <Field label="Slug * (url)" name="slug" defaultValue={initial?.slug} />
        <Field label="Icon (emoji or name)" name="icon" defaultValue={initial?.icon} />
        <Field label="Sort Order" name="sortOrder" defaultValue={initial?.sortOrder?.toString()} />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Description *</label>
        <textarea
          name="description"
          rows={4}
          defaultValue={initial?.description}
          className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-primary resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-800 disabled:opacity-60"
      >
        {pending ? "Saving..." : initial?.id ? "Update Service" : "Create Service"}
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