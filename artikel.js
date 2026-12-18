// Ambil 4 artikel terbaru dari WordPress arrayyan.travel (disimpan sementara 1 jam)
module.exports = async (req, res) => {
  try {
    const r = await fetch("https://arrayyan.travel/wp-json/wp/v2/posts?per_page=4&_embed");
    if (!r.ok) throw new Error(r.status);
    const data = (await r.json()).map(p => ({
      judul: p.title.rendered, link: p.link,
      ringkas: p.excerpt.rendered.replace(/<[^>]+>/g, "").split(/\s+/).slice(0, 14).join(" ") + "…",
      tanggal: new Date(p.date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
      kategori: p._embedded?.["wp:term"]?.[0]?.find(t => t.slug !== "blog")?.name || "",
      gambar: p._embedded?.["wp:featuredmedia"]?.[0]?.source_url || ""
    }));
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate");
    res.status(200).json(data);
  } catch (e) { res.status(502).json([]); }
};
