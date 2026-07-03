import Link from "next/link";
import { CONTENT_SCHEMA } from "@/lib/content-schema";
import { ArrowRight, FileText } from "lucide-react";

export default function PagesIndexPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#1a1a1a]">Page Content</h1>
        <p className="mt-1 text-sm text-[#6b7280]">Edit the content for every page on your website</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CONTENT_SCHEMA.map((page) => (
          <Link key={page.slug} href={`/admin/pages/${page.slug}`}
            className="bg-white rounded-xl border border-black/[0.06] p-5 hover:shadow-md hover:border-[#b08a5a]/30 transition-all group">
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-lg bg-[#b08a5a]/10 flex items-center justify-center mb-4">
                <FileText size={18} className="text-[#b08a5a]" />
              </div>
              <ArrowRight size={16} className="text-[#d1d5db] group-hover:text-[#b08a5a] transition-colors mt-1" />
            </div>
            <h2 className="font-bold text-[#1a1a1a]">{page.label}</h2>
            <p className="text-xs text-[#9ca3af] mt-1">{page.sections.length} sections</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
