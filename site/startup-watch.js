/* This classic script keeps recovery available even when the application module cannot evaluate. */
(function () {
  var panel = document.getElementById('startup');
  if (!panel) return;
  var status = document.getElementById('startup-status');
  var detail = document.getElementById('startup-detail');
  var retry = document.getElementById('startup-retry');
  var lite = document.getElementById('startup-lite');
  var diagnostic = /[?&](inspect|metrics|debug)=1(?:&|$)/.test(location.search);
  var stage = 'page';
  var phase = 'loading';
  var timer;
  var generation = 0;
  var history = [];
  var issues = [];
  var build = document.querySelector('meta[name="zeal-build"]');
  function note(message) {
    issues.push({stage:stage,message:String(message).slice(0,450)});
    if (issues.length > 10) issues.shift();
    if (diagnostic) detail.textContent = issues.map(function (item) {
      return item.stage + ' — ' + item.message;
    }).join('\n');
  }
  function step(next, message, mode) {
    clearTimeout(timer);
    stage = next;
    phase = mode || 'loading';
    history.push({stage:stage,ms:Math.round(performance.now())});
    if (history.length > 24) history.shift();
    panel.dataset.stage = stage;
    panel.dataset.mode = phase;
    panel.hidden = phase === 'hidden';
    status.textContent = message;
    detail.hidden = !diagnostic || !issues.length;
    if (phase === 'loading') timer = setTimeout(function () {
      fail('This step took too long. Retry or open the lightweight experience.', stage + ' timed out');
    }, 28000);
  }
  function fail(message, error) {
    note(error || message);
    generation++;
    step(stage, message, 'error');
    try { sessionStorage.setItem('zeal-last-startup-issue',JSON.stringify({stage:stage,issue:issues[issues.length-1],build:build && build.content})); }
    catch (_) { /* Recovery also works without storage. */ }
  }
  if (retry) retry.href = location.pathname + location.search;
  if (lite) {
    var search = location.search;
    lite.href = './lite.html' + search;
  }
  window.zealStartup = {
    step:step, fail:fail, note:note,
    generation:function () { return generation; },
    snapshot:function () {
      return {build:build ? build.content : 'development',stage:stage,mode:phase,history:history.slice(),issues:issues.slice()};
    }
  };
  function failed(event) {
    var target = event.target;
    var loadingScript = target && target.tagName === 'SCRIPT';
    var error = event.reason || event.payload || event.error;
    var message = (error && error.message) || event.message || (loadingScript && target.src) || 'An application resource failed.';
    if (phase === 'loading') fail('The application could not load. Retry or open the lightweight experience.', message);
    else note(message);
  }
  window.addEventListener('error', function (event) {
    if (event.target === window || (event.target && event.target.tagName === 'SCRIPT')) failed(event);
  }, true);
  window.addEventListener('unhandledrejection',failed);
  window.addEventListener('vite:preloadError',failed);
  step('page','Page loaded. Preparing the browser check.');
}());
