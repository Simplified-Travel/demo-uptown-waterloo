/* Mounts the planner on the page. Rarely needs changing. */
(function () {
    'use strict';
    var root = document.getElementById('plan');
    var config = window.DEMO_CONFIG || {};
    var missing = ['planner', 'supabaseUrl', 'supabaseKey', 'realtimeUrl'].filter(function (key) {
        return !config[key] || String(config[key]).indexOf('REPLACE') === 0;
    });
    if (missing.length) {
        root.innerHTML = '<p style="padding:16px;border:2px solid #a4361c;border-radius:8px;color:#a4361c;font-weight:600">Setup needed: fill in ' +
            missing.join(', ') + ' in config.js.</p>';
        return;
    }
    SimplifiedTravel.mount(root, {
        mode: 'kiosk',
        flow: 'survey',
        apiUrl: config.apiUrl,
        planner: config.planner,
        supabaseUrl: config.supabaseUrl,
        supabaseKey: config.supabaseKey,
        realtimeUrl: config.realtimeUrl,
        locale: 'en',
    }).then(function (widget) {
        // Keep the visitor looking at the planner once a plan starts
        widget.on('plan.created', function () { root.scrollIntoView({ behavior: 'smooth' }); });
    });
})();
