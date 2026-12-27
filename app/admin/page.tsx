import Link from "next/link";
import { ArrowLeft, ImagePlus, LayoutGrid, MessageCircle, Settings, ShieldCheck } from "lucide-react";
export default function AdminDemo() {
  return <main className="admin-page"><div className="admin-shell">
    <Link href="/" className="back-link"><ArrowLeft size={16}/> Back to website</Link>
    <div className="admin-heading"><span className="brand-mark">GP<span>&</span>S</span><div><p className="eyebrow dark">WEBSITE MANAGEMENT</p><h1>Admin <i>preview</i></h1></div></div>
    <div className="notice"><ShieldCheck size={18}/> Demo dashboard only. Secure authentication, database storage and live uploads must be connected before production use.</div>
    <div className="admin-stats"><div><ImagePlus/><strong>Gallery</strong><span>Manage jewellery photos</span></div><div><LayoutGrid/><strong>Collections</strong><span>Manage categories</span></div><div><MessageCircle/><strong>Enquiries</strong><span>View customer enquiries</span></div><div><Settings/><strong>Site settings</strong><span>Contact and location</span></div></div>
    <section className="admin-panel"><h2>Content management</h2><p>After Supabase is configured, this area will support uploading original jewellery photographs, replacing demo banners, editing collection details and updating showroom information.</p><div className="upload-placeholder"><ImagePlus size={30}/><strong>Original jewellery photos</strong><span>Upload management will be enabled after backend setup.</span></div></section>
  </div></main>;
}