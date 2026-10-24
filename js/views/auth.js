/**
 * Authentication View (Login Screen)
 */

window.renderAuthView = function() {
  const container = document.getElementById("mainContent");
  container.innerHTML = `
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-4">
      <div class="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full border border-slate-100/80">
        
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/30 mb-4">
            <i data-lucide="truck" class="w-8 h-8"></i>
          </div>
          <h1 class="text-2xl font-black text-slate-900 tracking-tight">Route Sales CRM</h1>
          <p class="text-xs text-slate-500 mt-1">Enterprise Distribution & Field Operations</p>
        </div>

        <form id="loginForm" class="space-y-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">User ID / Username</label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <i data-lucide="user" class="w-4 h-4"></i>
              </span>
              <input type="text" id="loginUsername" required placeholder="e.g. admin or agent1"
                class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-800 text-sm font-medium">
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Password</label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <i data-lucide="lock" class="w-4 h-4"></i>
              </span>
              <input type="password" id="loginPassword" required placeholder="••••••••"
                class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-800 text-sm font-medium">
            </div>
          </div>

          <div id="loginError" class="hidden p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-medium flex items-center gap-2">
            <i data-lucide="alert-circle" class="w-4 h-4 flex-shrink-0"></i>
            <span id="loginErrorText"></span>
          </div>

          <button type="submit"
            class="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2">
            <span>Sign In</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </form>

        <div class="mt-8 pt-6 border-t border-slate-100">
          <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs text-slate-600 space-y-2">
            <div class="font-bold text-slate-800 flex items-center gap-1.5">
              <i data-lucide="key" class="w-3.5 h-3.5 text-blue-600"></i>
              <span>Quick Demo Accounts:</span>
            </div>
            <div class="flex justify-between items-center py-1 border-b border-slate-200/60">
              <span>👑 <b>Super Admin:</b> <code class="bg-white px-1.5 py-0.5 rounded border text-[11px]">admin</code> / <code class="bg-white px-1.5 py-0.5 rounded border text-[11px]">admin123</code></span>
              <button onclick="window.quickFill('admin', 'admin123')" class="text-blue-600 hover:underline font-bold text-xs">Fill</button>
            </div>
            <div class="flex justify-between items-center py-1 border-b border-slate-200/60">
              <span>📱 <b>Field Sales:</b> <code class="bg-white px-1.5 py-0.5 rounded border text-[11px]">agent1</code> / <code class="bg-white px-1.5 py-0.5 rounded border text-[11px]">pass123</code></span>
              <button onclick="window.quickFill('agent1', 'pass123')" class="text-blue-600 hover:underline font-bold text-xs">Fill</button>
            </div>
            <div class="flex justify-between items-center py-1">
              <span>🧾 <b>Billing Staff:</b> <code class="bg-white px-1.5 py-0.5 rounded border text-[11px]">billing1</code> / <code class="bg-white px-1.5 py-0.5 rounded border text-[11px]">pass123</code></span>
              <button onclick="window.quickFill('billing1', 'pass123')" class="text-blue-600 hover:underline font-bold text-xs">Fill</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  `;

  if (window.lucide) lucide.createIcons();

  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const u = document.getElementById("loginUsername").value;
    const p = document.getElementById("loginPassword").value;
    const res = window.appState.login(u, p);
    if (!res.success) {
      const errBox = document.getElementById("loginError");
      const errTxt = document.getElementById("loginErrorText");
      errTxt.textContent = res.error;
      errBox.classList.remove("hidden");
    } else {
      window.router.navigate();
    }
  });

  window.quickFill = function(u, p) {
    document.getElementById("loginUsername").value = u;
    document.getElementById("loginPassword").value = p;
  };
};
