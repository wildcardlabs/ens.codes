// Point the link at the same page on enscodes.com. The redirect that brought the visitor here put the
// path they asked for in `from`; the fragment (where a redeem link carries its code) survives the
// redirect by itself. The host is fixed, so the link can only ever lead to enscodes.com.
;(function () {
  var params = new URLSearchParams(location.search)
  var from = params.get('from') || '/'
  params.delete('from')
  if (from.charAt(0) !== '/' || from.charAt(1) === '/' || from.charAt(1) === '\\') from = '/'
  if (from === '/') from = ''
  var query = params.toString()
  document.getElementById('go').href = 'https://enscodes.com' + from + (query ? '?' + query : '') + location.hash
})()
