#!/usr/bin/env python3
"""Generate a clean, valid single-page resume PDF for the portfolio.

This produces /public/resume.pdf with correct xref offsets so it opens in
all standard PDF viewers. Edit the CONTENT lines below to update the resume.
"""
import os

WIDTH, HEIGHT = 612, 792  # US Letter


def text_obj(lines):
    """Build a content stream from (x, y, size, font, text) tuples."""
    parts = ["BT"]
    for x, y, size, font, text in lines:
        safe = text.replace("\\", r"\\").replace("(", r"\(").replace(")", r"\)")
        parts.append(f"/{font} {size} Tf")
        parts.append(f"1 0 0 1 {x} {y} Tm")
        parts.append(f"({safe}) Tj")
    parts.append("ET")
    return "\n".join(parts)


def main():
    lines = []
    y = 740
    lines.append((60, y, 26, "F2", "Kamlesh Choudhary"))
    y -= 26
    lines.append((60, y, 13, "F1", "Full Stack Web Developer  |  DevxKamlesh"))
    y -= 18
    lines.append((60, y, 11, "F1", "Rajasthan, India  -  kamleshgchoudhary007@gmail.com"))
    y -= 16
    lines.append((60, y, 11, "F1", "GitHub: github.com/devxkamlesh"))
    y -= 34

    def section(title, items):
        nonlocal y
        lines.append((60, y, 14, "F2", title))
        y -= 6
        lines.append((60, y, 14, "F2", "_" * 70))
        y -= 20
        for it in items:
            lines.append((68, y, 11, "F1", it))
            y -= 16
        y -= 12

    section("Summary", [
        "Passionate Full Stack Developer building modern, scalable, and",
        "user-friendly web applications with the MERN stack, React, Next.js",
        "and TypeScript. Focused on SaaS, productivity tools and dashboards.",
    ])
    section("Skills", [
        "Frontend: HTML5, CSS3, JavaScript, TypeScript, React, Next.js,",
        "          Tailwind CSS, Shadcn UI, Framer Motion",
        "Backend:  Node.js, Express.js, REST APIs",
        "Database: MongoDB, PostgreSQL, Supabase",
        "Tools:    Git, GitHub, Vercel, VS Code, Postman, Figma",
    ])
    section("Experience", [
        "Full Stack Developer - Independent / Personal Projects (Present)",
        "Building modern web applications and personal projects focused on",
        "productivity, SaaS, and developer tools.",
    ])
    section("Featured Projects", [
        "DevSpace - Developer productivity platform (Next.js, Supabase)",
        "FocusForge - Smart productivity app (Flutter)",
        "ExpertCoder.tech - Technology blog (Next.js)",
    ])

    content = text_obj(lines)
    content_bytes = content.encode("latin-1")

    objects = []
    objects.append("<< /Type /Catalog /Pages 2 0 R >>")
    objects.append("<< /Type /Pages /Kids [3 0 R] /Count 1 >>")
    objects.append(
        f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {WIDTH} {HEIGHT}] "
        "/Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>"
    )
    objects.append(
        f"<< /Length {len(content_bytes)} >>\nstream\n{content}\nendstream"
    )
    objects.append("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")
    objects.append("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>")

    pdf = "%PDF-1.4\n"
    offsets = []
    for i, obj in enumerate(objects, start=1):
        offsets.append(len(pdf.encode("latin-1")))
        pdf += f"{i} 0 obj\n{obj}\nendobj\n"

    xref_pos = len(pdf.encode("latin-1"))
    n = len(objects) + 1
    pdf += f"xref\n0 {n}\n"
    pdf += "0000000000 65535 f \n"
    for off in offsets:
        pdf += f"{off:010d} 00000 n \n"
    pdf += (
        f"trailer\n<< /Size {n} /Root 1 0 R >>\n"
        f"startxref\n{xref_pos}\n%%EOF\n"
    )

    out_dir = os.path.join(os.path.dirname(__file__), "..", "public")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "resume.pdf")
    with open(out_path, "wb") as f:
        f.write(pdf.encode("latin-1"))
    print(f"Wrote {out_path} ({len(pdf)} bytes)")


if __name__ == "__main__":
    main()
