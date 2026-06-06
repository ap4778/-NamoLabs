const fs = require('fs');
const os = require('os');
const path = require('path');
const { exec } = require('child_process');

const timestamp = Date.now();
const filename = `architecture-review-${timestamp}.html`;
const tmpDir = os.tmpdir();
const filePath = path.join(tmpDir, filename);

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Architecture Review - NamoLabs</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script type="module">
        import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.esm.min.mjs';
        mermaid.initialize({ startOnLoad: true, theme: 'dark' });
    </script>
    <style>
        body { background-color: #0F0F0F; color: #F0EAE1; font-family: system-ui, -apple-system, sans-serif; }
        .card { background-color: #1C1C1C; border: 1px solid #3A3A3A; border-radius: 8px; padding: 24px; margin-bottom: 24px; }
        .badge { display: inline-block; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: bold; letter-spacing: 0.05em; text-transform: uppercase; }
        .badge-strong { background-color: #8FD400; color: #1C1C1C; }
        .badge-worth { background-color: #00BAE2; color: #1C1C1C; }
        .badge-speculative { background-color: #FF8709; color: #1C1C1C; }
    </style>
</head>
<body class="p-8 max-w-5xl mx-auto">
    <header class="mb-12 border-b border-[#3A3A3A] pb-6">
        <h1 class="text-4xl font-extrabold mb-2" style="color: #8FD400;">Architecture Deepening Review</h1>
        <p class="text-[#C0B9B0] text-lg">NamoLabs - Surfacing architectural friction and opportunities for leverage.</p>
    </header>

    <div class="card">
        <div class="flex justify-between items-start mb-4">
            <h2 class="text-2xl font-bold text-white">1. Decoupling Infrastructure from Domain Services</h2>
            <span class="badge badge-strong">Strong</span>
        </div>
        
        <div class="mb-6">
            <h3 class="text-sm uppercase tracking-widest text-[#6B6B6B] mb-1">Files</h3>
            <p class="font-mono text-sm text-[#00BAE2]">src/services/applicationsService.ts, src/services/contactService.ts</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
            <div>
                <h3 class="text-sm uppercase tracking-widest text-[#6B6B6B] mb-2">Problem</h3>
                <p class="text-[#C0B9B0] leading-relaxed">
                    The service modules directly import and invoke the <code class="bg-black px-1 py-0.5 rounded text-white">supabaseClient</code>. These modules are <strong>shallow</strong>; their interface is a thin pass-through to the database logic. Because there is no <strong>seam</strong>, testing domain logic (e.g., file validation, email regex) requires a live database connection or brittle module mocking.
                </p>
            </div>
            <div>
                <h3 class="text-sm uppercase tracking-widest text-[#6B6B6B] mb-2">Solution & Benefits</h3>
                <p class="text-[#C0B9B0] leading-relaxed">
                    Introduce <code class="bg-black px-1 py-0.5 rounded text-white">DatabasePort</code> and <code class="bg-black px-1 py-0.5 rounded text-white">StoragePort</code> interfaces. Implement these with a <code class="bg-black px-1 py-0.5 rounded text-white">SupabaseAdapter</code>. 
                    <br><br>
                    <strong>Locality:</strong> All Supabase dependencies move to one adapter folder.<br>
                    <strong>Leverage:</strong> Testing becomes trivial using an <code class="bg-black px-1 py-0.5 rounded text-white">InMemoryAdapter</code>.
                </p>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="bg-black p-4 rounded border border-[#3A3A3A]">
                <h4 class="text-center text-sm font-bold text-[#FF3131] mb-2">Before (Shallow & Coupled)</h4>
                <div class="mermaid">
                    graph TD
                        A[applicationsService] -->|Direct Import| B[supabaseClient]
                        C[contactService] -->|Direct Import| B
                        B --> D[(Supabase DB)]
                </div>
            </div>
            <div class="bg-black p-4 rounded border border-[#3A3A3A]">
                <h4 class="text-center text-sm font-bold text-[#1DC479] mb-2">After (Deep & Seamed)</h4>
                <div class="mermaid">
                    graph TD
                        A[applicationsService] -->|Depends on| P1((StoragePort))
                        A -->|Depends on| P2((DatabasePort))
                        C[contactService] -->|Depends on| P2
                        S[SupabaseAdapter] -.->|Implements| P1
                        S -.->|Implements| P2
                </div>
            </div>
        </div>
    </div>

    <div class="card">
        <div class="flex justify-between items-start mb-4">
            <h2 class="text-2xl font-bold text-white">2. Pure Domain Logic Extraction</h2>
            <span class="badge badge-worth">Worth exploring</span>
        </div>
        
        <div class="mb-6">
            <h3 class="text-sm uppercase tracking-widest text-[#6B6B6B] mb-1">Files</h3>
            <p class="font-mono text-sm text-[#00BAE2]">src/services/applicationsService.ts</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
            <div>
                <h3 class="text-sm uppercase tracking-widest text-[#6B6B6B] mb-2">Problem</h3>
                <p class="text-[#C0B9B0] leading-relaxed">
                    The <code class="bg-black px-1 py-0.5 rounded text-white">uploadResume</code> function intermingles pure domain constraints (e.g., a valid resume is under 5MB and is a PDF/DOC) with imperative I/O execution (uploading the file via Supabase SDK). This lacks <strong>locality</strong>—domain rules are hidden inside I/O pipelines.
                </p>
            </div>
            <div>
                <h3 class="text-sm uppercase tracking-widest text-[#6B6B6B] mb-2">Solution & Benefits</h3>
                <p class="text-[#C0B9B0] leading-relaxed">
                    Extract a pure <code class="bg-black px-1 py-0.5 rounded text-white">validateResume(file)</code> function that returns a validated <code class="bg-black px-1 py-0.5 rounded text-white">ValidatedResume</code> value object. The service then only orchestrates passing this object to the infrastructure.
                    <br><br>
                    <strong>Leverage:</strong> You can unit test every edge case of file validation without mocking the network or storage bucket.
                </p>
            </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="bg-black p-4 rounded border border-[#3A3A3A]">
                <h4 class="text-center text-sm font-bold text-[#FF3131] mb-2">Before</h4>
                <div class="mermaid">
                    sequenceDiagram
                        UI->>Service: uploadResume(File)
                        note over Service: Check size > 5MB
                        note over Service: Check MIME type
                        Service->>Supabase: upload(file)
                </div>
            </div>
            <div class="bg-black p-4 rounded border border-[#3A3A3A]">
                <h4 class="text-center text-sm font-bold text-[#1DC479] mb-2">After</h4>
                <div class="mermaid">
                    sequenceDiagram
                        UI->>Domain: validateResume(File)
                        Domain-->>UI: ValidatedResume
                        UI->>Service: uploadResume(ValidatedResume)
                        Service->>StoragePort: save(resume)
                </div>
            </div>
        </div>
    </div>

    <div class="card border border-[#8FD400] bg-[#1C1C1C]">
        <h2 class="text-xl font-bold text-white mb-2">Top Recommendation</h2>
        <p class="text-[#C0B9B0] leading-relaxed">
            <strong>Candidate 1 (Decoupling Infrastructure)</strong> is the highest leverage move. 
            Currently, the codebase is completely locked to Supabase. By introducing an adapter and explicit interfaces, you create a powerful <strong>seam</strong>. This single change unlocks the ability to write extremely fast, reliable, in-memory integration tests for the entire application, and forces business logic to live outside the database calls.
        </p>
    </div>
</body>
</html>`;

fs.writeFileSync(filePath, htmlContent, 'utf8');
console.log('Report saved to:', filePath);

const openCmd = process.platform === 'win32' ? 'start "" "' + filePath + '"' 
            : process.platform === 'darwin' ? 'open "' + filePath + '"' 
            : 'xdg-open "' + filePath + '"';

exec(openCmd, (err) => {
    if (err) {
        console.error('Failed to open HTML file automatically:', err);
    } else {
        console.log('Opened report in the browser.');
    }
});
