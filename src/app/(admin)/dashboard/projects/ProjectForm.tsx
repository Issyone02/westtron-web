"use client";

import { useActionState } from "react";
import { createProject, updateProject } from "./actions";

type ProjectData = {
  id?: string;
  title?: string;
  slug?: string;
  category?: string;
  client?: string;
  location?: string;
  description?: string;
  status?: string;
  completionDate?: string;
};

export function ProjectForm({ initial }: { initial?: ProjectData }) {
  const action = initial?.id
    ? updateProject.bind(null, initial.id)
    : createProject;
  const [state, formAction, pending] = useActionState(action, { error: "" });

  return (
    <form action={formAction} className="space-y-4 w-full max-w-2xl overflow-hidden">
      {state?.error && (
        <p className="bg-red-50 text-red-700 text-sm p-3 rounded-lg break-words">{state.error}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-w-0">
        <Field label="Title *" name="title" defaultValue={initial?.title} />
        <Field label="Slug * (url)" name="slug" defaultValue={initial?.slug} className="font-mono text-sm break-all" />
        <Field label="Category *" name="category" defaultValue={initial?.category} />
        <Field label="Client" name="client" defaultValue={initial?.client} />
        <Field label="Location" name="location" defaultValue={initial?.location} />
        <div>
          <label className="block text-sm font-medium mb-1">Completion Date</label>
          <input
            type="date"
            name="completionDate"
            defaultValue={initial?.completionDate}
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-primary min-w-0"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Status</label>
        <select
          name="status"
          defaultValue={initial?.status || "Completed"}
          className="w-full p-3 border rounded-lg bg-white outline-none focus:ring-2 focus:ring-primary"
        >
          <option>Completed</option>
          <option>Ongoing</option>
        </select>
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
        {pending ? "Saving..." : initial?.id ? "Update Project" : "Create Project"}
      </button>
    </form>
  );
}

function Field({ label, name, defaultValue, className = "" }: { label: string; name: string; defaultValue?: string; className?: string }) {
  return (
    <div className="min-w-0">
      <label className="block text-sm font-medium mb-1 truncate">{label}</label>
      <input
        name={name}
        defaultValue={defaultValue}
        className={`w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-primary min-w-0 ${className}`}
      />
    </div>
  );
}