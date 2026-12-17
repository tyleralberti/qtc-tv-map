function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Generic doc store over a backend {list(col), put(path,data), del(path)} with polling.
(function () {
  function makeDb(BK) {
    var subs = [];
    var busy = false;
    function snapOf(rows, q) {
      var ds = rows.map(function (r) {
        return {
          id: r.id,
          data: function data() {
            return r.data;
          }
        };
      });
      if (q.ob) {
        var k = q.ob;
        ds.sort(function (a, b) {
          var x = a.data()[k] || '',
            y = b.data()[k] || '';
          return q.dir === 'desc' ? x < y ? 1 : x > y ? -1 : 0 : x < y ? -1 : x > y ? 1 : 0;
        });
      }
      if (q.lim) ds = ds.slice(0, q.lim);
      return {
        docs: ds,
        metadata: {
          fromCache: false
        }
      };
    }
    function poll(_x) {
      return _poll.apply(this, arguments);
    }
    function _poll() {
      _poll = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(only) {
        var cols, _iterator, _step, _loop, _t2;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.p = _context4.n) {
            case 0:
              if (!busy) {
                _context4.n = 1;
                break;
              }
              return _context4.a(2);
            case 1:
              busy = true;
              cols = _toConsumableArray(new Set(subs.filter(function (s) {
                return !only || s.col === only;
              }).map(function (s) {
                return s.col;
              })));
              _iterator = _createForOfIteratorHelper(cols);
              _context4.p = 2;
              _loop = /*#__PURE__*/_regenerator().m(function _loop() {
                var c, rows, _t;
                return _regenerator().w(function (_context3) {
                  while (1) switch (_context3.p = _context3.n) {
                    case 0:
                      c = _step.value;
                      _context3.p = 1;
                      _context3.n = 2;
                      return BK.list(c);
                    case 2:
                      rows = _context3.v;
                      subs.filter(function (s) {
                        return s.col === c;
                      }).forEach(function (s) {
                        try {
                          s.cb(snapOf(rows, s.q));
                        } catch (e) {}
                      });
                      _context3.n = 4;
                      break;
                    case 3:
                      _context3.p = 3;
                      _t = _context3.v;
                      subs.filter(function (s) {
                        return s.col === c;
                      }).forEach(function (s) {
                        return s.err && s.err(_t);
                      });
                    case 4:
                      return _context3.a(2);
                  }
                }, _loop, null, [[1, 3]]);
              });
              _iterator.s();
            case 3:
              if ((_step = _iterator.n()).done) {
                _context4.n = 5;
                break;
              }
              return _context4.d(_regeneratorValues(_loop()), 4);
            case 4:
              _context4.n = 3;
              break;
            case 5:
              _context4.n = 7;
              break;
            case 6:
              _context4.p = 6;
              _t2 = _context4.v;
              _iterator.e(_t2);
            case 7:
              _context4.p = 7;
              _iterator.f();
              return _context4.f(7);
            case 8:
              busy = false;
            case 9:
              return _context4.a(2);
          }
        }, _callee3, null, [[2, 6, 7, 8]]);
      }));
      return _poll.apply(this, arguments);
    }
    setInterval(function () {
      if (!document.hidden) poll();
    }, 4000);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) poll();
    });
    var colOf = function colOf(p) {
      return p.split('/').slice(0, -1).join('/');
    };
    function collection(col) {
      var q = {};
      var api = {
        orderBy: function orderBy(k, dir) {
          q.ob = k;
          q.dir = dir;
          return api;
        },
        limit: function limit(n) {
          q.lim = n;
          return api;
        },
        onSnapshot: function onSnapshot(cb, err) {
          var s = {
            col: col,
            cb: cb,
            err: err,
            q: q
          };
          subs.push(s);
          setTimeout(function () {
            return poll(col);
          }, 0);
          return function () {
            var i = subs.indexOf(s);
            if (i >= 0) subs.splice(i, 1);
          };
        }
      };
      return api;
    }
    function doc(path) {
      return {
        set: function () {
          var _set = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(data) {
            return _regenerator().w(function (_context) {
              while (1) switch (_context.n) {
                case 0:
                  _context.n = 1;
                  return BK.put(path, colOf(path), data);
                case 1:
                  setTimeout(function () {
                    busy = false;
                    poll(colOf(path));
                  }, 50);
                case 2:
                  return _context.a(2);
              }
            }, _callee);
          }));
          function set(_x2) {
            return _set.apply(this, arguments);
          }
          return set;
        }(),
        delete: function () {
          var _delete2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
            return _regenerator().w(function (_context2) {
              while (1) switch (_context2.n) {
                case 0:
                  _context2.n = 1;
                  return BK.del(path);
                case 1:
                  setTimeout(function () {
                    busy = false;
                    poll(colOf(path));
                  }, 50);
                case 2:
                  return _context2.a(2);
              }
            }, _callee2);
          }));
          function _delete() {
            return _delete2.apply(this, arguments);
          }
          return _delete;
        }()
      };
    }
    return {
      collection: collection,
      doc: doc
    };
  }
  window.QTCmakeDb = makeDb;
  // local test backend
  window.QTClocalBackend = function () {
    var K = 'qtc-local-docs';
    var get = function get() {
      try {
        return JSON.parse(localStorage.getItem(K) || '{}');
      } catch (e) {
        return {};
      }
    };
    return {
      list: function () {
        var _list = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(c) {
          var all;
          return _regenerator().w(function (_context5) {
            while (1) switch (_context5.n) {
              case 0:
                all = get();
                return _context5.a(2, Object.keys(all).filter(function (p) {
                  return all[p].col === c;
                }).map(function (p) {
                  return {
                    id: p.split('/').pop(),
                    data: all[p].data
                  };
                }));
            }
          }, _callee4);
        }));
        function list(_x3) {
          return _list.apply(this, arguments);
        }
        return list;
      }(),
      put: function () {
        var _put = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(p, c, d) {
          var all;
          return _regenerator().w(function (_context6) {
            while (1) switch (_context6.n) {
              case 0:
                all = get();
                all[p] = {
                  col: c,
                  data: d
                };
                localStorage.setItem(K, JSON.stringify(all));
              case 1:
                return _context6.a(2);
            }
          }, _callee5);
        }));
        function put(_x4, _x5, _x6) {
          return _put.apply(this, arguments);
        }
        return put;
      }(),
      del: function () {
        var _del = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(p) {
          var all;
          return _regenerator().w(function (_context7) {
            while (1) switch (_context7.n) {
              case 0:
                all = get();
                delete all[p];
                localStorage.setItem(K, JSON.stringify(all));
              case 1:
                return _context7.a(2);
            }
          }, _callee6);
        }));
        function del(_x7) {
          return _del.apply(this, arguments);
        }
        return del;
      }()
    };
  };
})();
// Supabase backend: all reads and writes go through passcode-checked SQL functions.
(function () {
  function rpc(fn, args) {
    var C = window.QTCCFG;
    return fetch(C.url + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: {
        'apikey': C.key,
        'Authorization': 'Bearer ' + C.key,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(args)
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (t) {
        throw new Error(t || String(r.status));
      });
      return r.text().then(function (t) {
        return t ? JSON.parse(t) : null;
      });
    });
  }
  var pass = function pass() {
    return window.QTCPASS || '';
  };
  if (!window.QTCCFG) return;
  window.QTCsupaBackend = function () {
    return {
      list: function list(c) {
        return rpc('qtc_list', {
          p_pass: pass(),
          p_col: c
        }).then(function (rows) {
          return (rows || []).map(function (r) {
            return {
              id: r.path.split('/').pop(),
              data: r.data
            };
          });
        });
      },
      put: function put(p, c, d) {
        return rpc('qtc_put', {
          p_pass: pass(),
          p_path: p,
          p_col: c,
          p_data: d
        });
      },
      del: function del(p) {
        return rpc('qtc_del', {
          p_pass: pass(),
          p_path: p
        });
      }
    };
  };
  window.QTCCHECK = function (p) {
    return rpc('qtc_check', {
      p_pass: p
    }).then(function (ok) {
      if (!ok) throw new Error('bad');
    });
  };
  window.QTCDATA = function () {
    return rpc('qtc_get', {
      p_pass: pass(),
      p_path: 'base/data'
    });
  };
  window.QTCUP = {
    upload: function upload(blob) {
      var C = window.QTCCFG;
      var name = Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.jpg';
      return fetch(C.url + '/storage/v1/object/' + C.bucket + '/' + name, {
        method: 'POST',
        headers: {
          'apikey': C.key,
          'Authorization': 'Bearer ' + C.key,
          'Content-Type': 'image/jpeg',
          'x-upsert': 'false'
        },
        body: blob
      }).then(function (r) {
        if (!r.ok) throw new Error('Upload failed');
        return {
          id: name,
          url: C.url + '/storage/v1/object/public/' + C.bucket + '/' + name
        };
      });
    },
    delete: function _delete() {
      return Promise.resolve();
    }
  };
})();
{
  var keep = function keep(c, o) {
    var L = LOC[c],
      n = Date.now();
    for (var k in L) {
      var x = L[k];
      if (n > x.until) {
        delete L[k];
        continue;
      }
      var r = o[k];
      var sa = String(r ? r.doneAt || r.at || '' : ''),
        sb = String(x.doc.doneAt || x.doc.at || '');
      if (!r || sa < sb) o[k] = x.doc;else delete L[k];
    }
    return o;
  };
  var mark = function mark(c, k, doc) {
    LOC[c][k] = {
      doc: doc,
      until: Date.now() + 20000
    };
  };
  var hit = function hit(known, sc) {
    known = norm(known);
    sc = norm(sc);
    if (!known || !sc) return false;
    if (known === sc || sc.endsWith(known) || known.endsWith(sc)) return true;
    var m = known.match(/^([A-Z]+)(\d{3,})$/);
    return !!(m && sc.includes(m[1]) && sc.endsWith(m[2]));
  };
  var buildRooms = function buildRooms() {
    R = {};
    D.rooms.forEach(function (b) {
      var _o$note;
      var o = ov[b.id] || {};
      R[b.id] = _objectSpread(_objectSpread({}, b), {}, {
        need: o.need || b.need,
        dec: o.dec || b.dec,
        note: (_o$note = o.note) !== null && _o$note !== void 0 ? _o$note : b.note,
        ready: !!o.ready,
        photos: o.photos || []
      });
    });
  };
  var tvsNow = function tvsNow() {
    var base = D.tvs.map(function (t) {
      return _objectSpread(_objectSpread({}, t), {}, {
        flags: _toConsumableArray(t.flags)
      });
    });
    var used = new Set();
    var out = base;
    Object.entries(scans).forEach(function (_ref) {
      var _ref2 = _slicedToArray(_ref, 2),
        id = _ref2[0],
        s = _ref2[1];
      var t = base.find(function (t) {
        return !used.has(t.id) && (hit(t.serial, s.serial) || hit(t.box, s.serial));
      });
      if (t) {
        used.add(t.id);
        t.from = t.room;
        t.room = s.room || t.room;
        t.spot = s.spot || t.spot;
        t.decoder = s.decoder || '';
        t.scanSerial = s.serial;
        t.scanId = id;
        t.at = s.at;
        if (s.size) t.size = +s.size;
        t.flags = t.flags.filter(function (f) {
          return f !== 'unassigned' && f !== 'guess';
        });
        t.flags.push('scan');
      } else out.push({
        id: 'scan-' + id,
        scanId: id,
        size: +s.size || 0,
        serial: s.serial,
        box: '',
        room: s.room || 'unassigned',
        spot: s.spot || '',
        decoder: s.decoder || '',
        at: s.at,
        flags: ['scan', 'new'],
        acc: {},
        comment: ''
      });
    });
    D.rooms.forEach(function (b) {
      var r = R[b.id];
      if (!r || r.perm) return;
      SZ.forEach(function (z) {
        var n = +r.need[z] || 0;
        var have = out.filter(function (t) {
          return t.room === r.id && String(t.size) === z && !t.flags.includes('notv');
        }).length;
        for (var i = have; i < n; i++) out.push({
          id: "slot-".concat(r.id, "-").concat(z, "-").concat(i + 1),
          size: +z,
          serial: '',
          box: '',
          room: r.id,
          spot: '',
          decoder: '',
          flags: [],
          acc: {},
          comment: '',
          slot: true
        });
      });
    });
    out.forEach(function (t) {
      var k = tst[t.id] || {},
        sh = t.s || {};
      var pm = t.flags.includes('perm');
      var v = function v(f) {
        return f in k ? !!k[f] : !!sh[f];
      };
      t.inst = pm || v('inst');
      t.del = t.inst || v('del');
      t.dinst = v('dinst');
      t.ddel = t.dinst || v('ddel');
      t.hdmi = v('hdmi');
      t.hdel = t.hdmi || v('hdel');
      if ('dec' in k) t.dec = k.dec;
      t.dec = t.dec || t.decoder || '';
      t.ser = 'ser' in k ? k.ser : t.scanSerial || t.serial || '';
      t.cmt = 'cmt' in k ? String(k.cmt || '') : String(t.comment || '').trim();
    });
    var sn = function sn(x) {
      var m = String(x || '').match(/\d+/);
      return m ? +m[0] : 999;
    };
    var byR = {};
    out.forEach(function (t) {
      if (t.room === 'unassigned' || t.room === 'spare') return;
      (byR[t.room] = byR[t.room] || []).push(t);
    });
    Object.values(byR).forEach(function (a) {
      a.sort(function (x, y) {
        return (+y.size || 0) - (+x.size || 0) || sn(x.spot) - sn(y.spot) || (x.row || 999) - (y.row || 999);
      });
      a.forEach(function (t, i) {
        t.no = i + 1;
      });
    });
    return out;
  };
  var roomStat = function roomStat(r) {
    var tv = T.filter(function (t) {
        return t.room === r.id;
      }),
      dc = [];
    var need = sum(r.need),
      d = r.dec || {},
      dn = Math.max((+d.in || 0) + (+d.todo || 0), tv.filter(function (t) {
        return t.dec;
      }).length);
    var ok = tv.filter(function (t) {
        return t.inst;
      }).length,
      dl = tv.filter(function (t) {
        return t.del;
      }).length,
      dok = Math.min(dn, tv.filter(function (t) {
        return t.dinst;
      }).length),
      ddl = Math.min(dn, tv.filter(function (t) {
        return t.ddel;
      }).length);
    var iss = tv.some(function (t) {
      return t.flags.some(function (f) {
        return ['dup', 'notv', 'box', 'twin'].includes(f);
      });
    });
    var st = r.perm || r.ready || need + dn > 0 && ok >= need && dok >= dn ? 'g' : !need && !tv.length && !dn ? 'none' : dl + ddl > 0 ? 'o' : 'r';
    return {
      tv: tv,
      dc: dc,
      need: need,
      dn: dn,
      ok: ok,
      dl: dl,
      dok: dok,
      ddl: ddl,
      iss: iss,
      st: st,
      done: st === 'g',
      cm: openCm(r.id).length
    };
  };
  var openCm = function openCm(id) {
    var tv = [];
    T.forEach(function (t) {
      if (t.room !== id) return;
      cmLines(t).forEach(function (x) {
        return tv.push({
          text: x,
          tvl: "TV ".concat(t.no || '', " ").concat(t.size ? t.size + '"' : '').replace(/\s+/g, ' ').trim()
        });
      });
    });
    return Object.keys(cms).map(function (k) {
      return Object.assign({
        id: k
      }, cms[k]);
    }).filter(function (c) {
      return c.room === id && !c.done && !c.tv;
    }).concat(tv);
  };
  var areaStat = function areaStat(a) {
    var ss = D.rooms.filter(function (r) {
      return r.area === a;
    }).map(function (r) {
      return roomStat(R[r.id]);
    }).filter(function (s) {
      return s.st !== 'none';
    });
    if (!ss.length) return {
      st: 'none',
      need: 0
    };
    var need = ss.reduce(function (x, s) {
      return x + s.need;
    }, 0);
    return {
      need: need,
      st: ss.every(function (s) {
        return s.st === 'g';
      }) ? 'g' : ss.every(function (s) {
        return s.st === 'r';
      }) ? 'r' : 'o'
    };
  };
  var render = function render() {
    buildRooms();
    T = tvsNow();
    var rs = D.rooms.map(function (r) {
      return roomStat(R[r.id]);
    });
    var c = function c(k) {
      return rs.filter(function (s) {
        return s.st === k;
      }).length;
    };
    var need = rs.reduce(function (a, s) {
        return a + s.need;
      }, 0),
      dn = rs.reduce(function (a, s) {
        return a + s.dn;
      }, 0),
      dok = rs.reduce(function (a, s) {
        return a + s.dok;
      }, 0);
    var inn = rs.reduce(function (a, s) {
        return a + Math.min(s.ok, s.need);
      }, 0),
      dl = rs.reduce(function (a, s) {
        return a + Math.min(s.dl, s.need);
      }, 0);
    $('stats').innerHTML = "<span><b>".concat(dl, "/").concat(need, "</b> delivered</span><span><b>").concat(inn, "/").concat(need, "</b> installed</span><span><b>").concat(dok, "/").concat(dn, "</b> decoders</span><span><b>").concat(c('g'), "</b> ready</span><span><b>").concat(c('o'), "</b> part</span><span><b>").concat(c('r'), "</b> empty</span>") + (dbOk ? '' : '<span class="small" style="color:#fff;opacity:.8">Saving off</span>');
    drawMap('m-l1', HL1);
    drawMap('m-site', HSITE);
    drawRooms();
    drawIssues();
    drawLog();
    if (cur && !editing) {
      if (typing()) pend = true;else {
        pend = false;
        openRoom(cur, true);
      }
    }
  };
  var drawMap = function drawMap(id, hs) {
    var m = $(id);
    m.querySelectorAll('.hs').forEach(function (e) {
      return e.remove();
    });
    hs.forEach(function (h) {
      var b = document.createElement('button');
      b.className = 'hs';
      b.style.cssText = "left:".concat(h.x, "%;top:").concat(h.y, "%;width:").concat(h.w, "%;height:").concat(h.h, "%");
      var lab = '';
      var cm = 0;
      if (h.a) {
        var s = areaStat(h.a);
        b.classList.add(s.st);
        lab = h.n + ' ' + s.need;
        cm = D.rooms.filter(function (r) {
          return r.area === h.a;
        }).some(function (r) {
          return openCm(r.id).length;
        });
        b.onclick = function () {
          return openArea(h.a);
        };
      } else if (h.r && R[h.r]) {
        var _s = roomStat(R[h.r]);
        lab = _s.need ? "".concat(Math.min(_s.ok, _s.need), "/").concat(_s.need) : String(_s.tv.length);
        b.classList.add(_s.st);
        if (_s.iss) lab += ' !';
        cm = _s.cm;
        b.onclick = function () {
          return openRoom(h.r);
        };
      } else {
        b.classList.add('none');
        lab = '0';
        b.onclick = function () {
          return openPlain(h.n);
        };
      }
      b.innerHTML = "<span>".concat(esc(lab), "</span>") + (cm ? '<i class="bell" aria-label="Open comment"></i>' : '');
      b.setAttribute('aria-label', h.n + (h.r && R[h.r] ? ', ' + ST[roomStat(R[h.r]).st] : ''));
      b.title = h.n;
      m.appendChild(b);
    });
  };
  var needTxt = function needTxt(r) {
    return SZ.filter(function (s) {
      return r.need[s];
    }).map(function (s) {
      return "".concat(s, "\" x").concat(r.need[s]);
    }).join(' · ');
  };
  var rowHtml = function rowHtml(b) {
    var r = R[b.id] || b;
    var s = roomStat(r);
    var p = r.perm ? '<span class="pill ok">Fixed</span>' : s.need ? "<span class=\"pill ".concat(s.st === 'g' ? 'ok' : s.st === 'o' ? 'warn' : 'bad', "\">").concat(Math.min(s.ok, s.need), "/").concat(s.need, "</span>") : "<span class=\"pill\">".concat(s.tv.length, "</span>");
    return "<button class=\"row\" data-r=\"".concat(esc(r.id), "\"><span class=\"dot ").concat(s.st, "\" title=\"").concat(ST[s.st], "\"></span><span class=\"nm\">").concat(esc(r.name)).concat(s.iss ? ' !' : '').concat(s.cm ? " <i class=\"cmd\" aria-label=\"".concat(s.cm, " open comments\"></i>") : '', "<span class=\"sub\">").concat(esc(needTxt(r) || 'No TVs needed'), "</span></span>").concat(p, "</button>");
  };
  var drawRooms = function drawRooms() {
    var q = norm($('q').value);
    var areas = _toConsumableArray(new Set(D.rooms.map(function (r) {
      return r.area;
    })));
    $('roomlist').innerHTML = areas.map(function (a) {
      var rs = D.rooms.filter(function (r) {
        return r.area === a && (!q || norm(r.name).includes(q) || T.some(function (t) {
          return t.room === r.id && (norm(t.serial).includes(q) || norm(t.box).includes(q) || norm(t.decoder).includes(q) || norm(t.ser).includes(q) || norm(t.dec).includes(q));
        }));
      });
      return rs.length ? "<h2>".concat(esc(a), "</h2><div class=\"list\">").concat(rs.map(rowHtml).join(''), "</div>") : '';
    }).join('') || '<p class="small">No match</p>';
  };
  var drawIssues = function drawIssues() {
    var groups = [['dup', 'Same serial on two rows'], ['notv', 'Box but no TV'], ['box', 'TV and box serials differ'], ['twin', 'Two TVs on one spot'], ['unassigned', 'No room yet'], ['guess', 'Room match is a guess']];
    var oc = D.rooms.filter(function (r) {
      return openCm(r.id).length;
    });
    $('issuelist').innerHTML = (oc.length ? "<h2>Open comments ".concat(oc.length, "</h2><div class=\"list\">").concat(oc.map(function (r) {
      return "<button class=\"row\" data-r=\"".concat(esc(r.id), "\"><i class=\"cmd\"></i><span class=\"nm\">").concat(esc(r.name), "<span class=\"sub\">").concat(esc((openCm(r.id)[0].tvl ? openCm(r.id)[0].tvl + ': ' : '') + openCm(r.id)[0].text.slice(0, 80)), "</span></span><span class=\"pill\">").concat(openCm(r.id).length, "</span></button>");
    }).join(''), "</div>") : '') + groups.map(function (_ref3) {
      var _ref4 = _slicedToArray(_ref3, 2),
        f = _ref4[0],
        h = _ref4[1];
      var ts = T.filter(function (t) {
        return t.flags.includes(f) && !t.flags.includes('scan');
      });
      if (!ts.length) return '';
      return "<h2>".concat(h, " ").concat(ts.length, "</h2><div class=\"list\">").concat(ts.map(function (t) {
        return "<button class=\"row\" data-r=\"".concat(esc(t.room), "\"><span class=\"pill\">").concat(t.size || '?', "\"</span><span class=\"nm\"><span class=\"ser\">").concat(esc(t.serial || 'No serial'), "</span><span class=\"sub\">").concat(esc((R[t.room] || {}).name || t.room)).concat(t.spot ? ' · ' + esc(t.spot) : '').concat(t.box && t.box !== t.serial ? ' · Box ' + esc(t.box) : '', "</span></span></button>");
      }).join(''), "</div>");
    }).join('');
  };
  var tvHtml = function tvHtml(t) {
    var fl = t.flags.map(function (f) {
      return FL[f] ? "<span class=\"flag ".concat(FL[f][1], "\">").concat(FL[f][0], "</span>") : '';
    }).join(' ');
    var acc = t.acc ? Object.entries(t.acc).filter(function (_ref5) {
      var _ref6 = _slicedToArray(_ref5, 2),
        k = _ref6[0],
        v = _ref6[1];
      return v === false;
    }).map(function (_ref7) {
      var _ref8 = _slicedToArray(_ref7, 1),
        k = _ref8[0];
      return 'No ' + k;
    }).join(', ') : '';
    return "<div class=\"tv\"><div class=\"top\"><span class=\"sz\">".concat(t.size ? t.size + '"' : '?', "</span>").concat(t.no ? "<span class=\"pill\">TV ".concat(t.no, "</span>") : '').concat(t.spot && !/^\d+$/.test(t.spot) ? "<span class=\"pill\">".concat(esc(t.spot), "</span>") : '').concat(fl, "</div>\n <div class=\"grp\"><label class=\"dl\" for=\"ts-").concat(esc(t.id), "\">TV ").concat(t.no || '', " serial</label><input class=\"in\" id=\"ts-").concat(esc(t.id), "\" data-ser=\"").concat(esc(t.id), "\" value=\"").concat(esc(t.ser), "\" placeholder=\"TV serial\" autocomplete=\"off\" autocapitalize=\"characters\" spellcheck=\"false\">\n <div class=\"cks\">").concat(CK(t, 'del', 'Delivered')).concat(CK(t, 'inst', 'Installed'), "</div></div>\n <div class=\"grp\"><label class=\"dl\" for=\"dc-").concat(esc(t.id), "\">Decoder ").concat(t.no || '', " serial</label><input class=\"in\" id=\"dc-").concat(esc(t.id), "\" data-dec=\"").concat(esc(t.id), "\" value=\"").concat(esc(t.dec), "\" placeholder=\"Decoder serial\" autocomplete=\"off\" autocapitalize=\"characters\" spellcheck=\"false\">\n <div class=\"cks\">").concat(CK(t, 'ddel', 'Delivered')).concat(CK(t, 'dinst', 'Installed'), "</div></div>\n <div class=\"grp\"><div class=\"dl\">HDMI cable</div><div class=\"cks\">").concat(CK(t, 'hdel', 'Delivered'), "</div></div>\n ").concat(t.box && t.box !== t.serial ? "<div class=\"kv\">Box ".concat(esc(t.box), "</div>") : '', "\n <div class=\"kv\">").concat(acc ? esc(acc) : '').concat(t.from && t.from !== t.room ? ' · Sheet: ' + esc((R[t.from] || {}).name || t.from) : '', "</div>\n ").concat(R[t.room] ? photoHtml(R[t.room], false, t.id) : '').concat(tvCm(t), "\n <div class=\"ir\" style=\"margin-top:6px\">").concat(assets && R[t.room] ? "<button class=\"btn sm\" data-addph=\"".concat(esc(t.room), "\" data-phtv=\"").concat(esc(t.id), "\">Photo</button>") : '', "</div></div>");
  };
  var tvCm = function tvCm(t) {
    return cmLines(t).map(function (x, i) {
      return "<div class=\"cm\"><div><i class=\"cmd\"></i> ".concat(esc(x), "</div><button class=\"btn sm\" data-tvdone=\"").concat(esc(t.id), "\" data-i=\"").concat(i, "\">Done</button></div>");
    }).join('') + "<div class=\"cmw\"><textarea class=\"in cmtx\" rows=\"1\" placeholder=\"Comment on this TV\"></textarea><button class=\"btn sm\" data-tvadd=\"".concat(esc(t.id), "\">Post</button></div>");
  };
  var cmHtml = function cmHtml(id, tv) {
    var l = Object.keys(cms).map(function (k) {
      return Object.assign({
        id: k
      }, cms[k]);
    }).filter(function (c) {
      return c.room === id && (tv ? c.tv === tv : !c.tv);
    }).sort(function (x, y) {
      return x.done - y.done || (x.at < y.at ? 1 : -1);
    });
    return l.map(function (c) {
      return "<div class=\"cm".concat(c.done ? ' done' : '', "\"><div>").concat(c.done ? '' : '<i class="cmd"></i> ').concat(esc(c.text), "</div><div class=\"small\">").concat(esc(c.by || 'Someone'), " \xB7 ").concat(esc(fmt(c.at))).concat(c.done ? " \xB7 Done by ".concat(esc(c.doneBy || '')) : '', "</div>").concat(c.done ? '' : "<button class=\"btn sm\" data-cmdone=\"".concat(esc(c.id), "\">Done</button>"), "</div>");
    }).join('') || (tv ? '' : '<p class="small">No comments</p>');
  };
  var cmBox = function cmBox(id, tv) {
    return "<div class=\"cmw\"><textarea class=\"in cmtx\"".concat(tv ? '' : ' id="cm-txt"', " rows=\"").concat(tv ? 1 : 2, "\" placeholder=\"").concat(tv ? 'Comment on this TV' : 'Add a room comment', "\"></textarea><button class=\"btn").concat(tv ? ' sm' : '', "\" data-cmadd=\"").concat(esc(id), "\" data-tv=\"").concat(esc(tv || ''), "\">Post</button></div>");
  };
  var photoHtml = function photoHtml(r, rm, tv) {
    var L = r.photos.map(function (p, i) {
      return [p, i];
    }).filter(function (_ref9) {
      var _ref0 = _slicedToArray(_ref9, 1),
        p = _ref0[0];
      return tv === 'ALL' || (tv ? p.tv === tv : !p.tv);
    });
    if (!L.length) return '';
    return "<div class=\"ph\">".concat(L.map(function (_ref1) {
      var _ref10 = _slicedToArray(_ref1, 2),
        p = _ref10[0],
        i = _ref10[1];
      return "<button data-ph=\"".concat(i, "\" aria-label=\"Photo ").concat(i + 1, "\"><img src=\"").concat(esc(purl(p)), "\" alt=\"\">").concat(rm ? "<span class=\"rm\" data-phrm=\"".concat(i, "\" aria-label=\"Remove photo\">\xD7</span>") : '', "</button>");
    }).join(''), "</div>");
  };
  var show = function show(html, keep) {
    var sh = $('sheet'),
      y = sh.scrollTop;
    sh.innerHTML = html;
    $('veil').hidden = false;
    sh.scrollTop = keep ? y : 0;
  };
  var openRoom = function openRoom(id, quiet) {
    var r = R[id];
    if (!r) return;
    cur = id;
    editing = null;
    var s = roomStat(r);
    var d = r.dec || {};
    var hl = [].concat(HL1, HSITE).filter(function (h) {
      return h.r === id && h.g;
    }).length;
    show("<div class=\"sh\"><h3>".concat(esc(r.name), "</h3>").concat(X, "</div>\n <div class=\"meta\"><span class=\"dot ").concat(s.st, "\" style=\"display:inline-block;vertical-align:-1px\"></span> ").concat(ST[s.st], " \xB7 ").concat(esc(r.area)).concat(r.perm ? ' · Permanent install' : '').concat(hl ? ' · Plan match is a guess' : '', "</div>\n <div class=\"chips\">").concat(SZ.filter(function (z) {
      return r.need[z];
    }).map(function (z) {
      return "<span class=\"pill\">".concat(z, "\" x").concat(r.need[z], "</span>");
    }).join('')).concat(r.perm ? '<span class="pill ok">Fixed</span>' : s.need ? "<span class=\"pill\">Delivered ".concat(Math.min(s.dl, s.need), "/").concat(s.need, "</span><span class=\"pill ").concat(s.st === 'g' ? 'ok' : '', "\">Installed ").concat(Math.min(s.ok, s.need), "/").concat(s.need, "</span>") : '', "</div>\n <div class=\"chips\"><span class=\"pill\">Decoders ").concat(s.dn, "</span>").concat(s.dn ? "<span class=\"pill\">Delivered ".concat(s.ddl, "/").concat(s.dn, "</span><span class=\"pill ").concat(s.dok >= s.dn ? 'ok' : '', "\">Installed ").concat(s.dok, "/").concat(s.dn, "</span>") : '').concat(d.spare ? "<span class=\"pill\">Spare ".concat(d.spare, "</span>") : '', "</div>\n ").concat(s.cm ? "<div class=\"note\"><i class=\"cmd\"></i> ".concat(s.cm, " open comment").concat(s.cm > 1 ? 's' : '', "</div>") : '', "\n ").concat(r.note ? "<div class=\"note\">".concat(esc(r.note), "</div>") : '', "\n ").concat(photoHtml(r, false, null), "\n <div class=\"ir\"><button class=\"btn\" style=\"flex:1\" data-edit=\"").concat(esc(id), "\">Edit room</button>").concat(assets ? "<button class=\"btn\" style=\"flex:1\" data-addph=\"".concat(esc(id), "\">Add photo</button>") : '', "</div>\n <div class=\"msg\" id=\"r-msg\"></div>\n ").concat(_toConsumableArray(s.tv).sort(function (a, b) {
      return (a.no || 99) - (b.no || 99);
    }).map(tvHtml).join('') || '<p class="small">No TVs logged for this room</p>', "\n <h2>Room comments</h2>").concat(cmHtml(id), "\n ").concat(cmBox(id)), quiet);
  };
  var openEdit = function openEdit(id) {
    var r = R[id];
    editing = id;
    cur = id;
    var d = r.dec || {};
    show("<div class=\"sh\"><h3>Edit ".concat(esc(r.name), "</h3>").concat(X, "</div><div class=\"meta\">").concat(esc(Y), "</div>\n <label>TVs needed</label><div class=\"grid3\">").concat(SZ.map(function (z) {
      return "<div><label for=\"e-".concat(z, "\">").concat(z, "\"</label><input class=\"in\" data-ef id=\"e-").concat(z, "\" type=\"number\" inputmode=\"numeric\" min=\"0\" value=\"").concat(+r.need[z] || 0, "\"></div>");
    }).join(''), "</div>\n <label>Decoders</label><div class=\"grid3\">").concat([['in', 'In'], ['todo', 'To do'], ['spare', 'Spare']].map(function (_ref11) {
      var _ref12 = _slicedToArray(_ref11, 2),
        k = _ref12[0],
        l = _ref12[1];
      return "<div><label for=\"e-d".concat(k, "\">").concat(l, "</label><input class=\"in\" data-ef id=\"e-d").concat(k, "\" type=\"number\" inputmode=\"numeric\" min=\"0\" value=\"").concat(+d[k] || 0, "\"></div>");
    }).join(''), "</div>\n <label for=\"e-note\">Notes</label><textarea class=\"in\" data-ef id=\"e-note\">").concat(esc(r.note || ''), "</textarea>\n ").concat(r.perm ? '' : "<label class=\"ck\"><input type=\"checkbox\" data-ef id=\"e-ready\" ".concat(r.ready ? 'checked' : '', "> Mark room ready</label>"), "\n ").concat(r.photos.length ? '<label>Photos</label>' : '').concat(photoHtml(r, true, 'ALL'), "\n <div class=\"msg\" id=\"e-msg\">Changes save on their own</div>\n <button class=\"btn pri\" style=\"width:100%;margin-top:10px\" data-r=\"").concat(esc(id), "\">Done</button>"));
  };
  var openArea = function openArea(a) {
    cur = null;
    editing = null;
    var rs = D.rooms.filter(function (r) {
      return r.area === a;
    });
    show("<div class=\"sh\"><h3>".concat(esc(a), "</h3>").concat(X, "</div><div class=\"meta\">").concat(rs.length, " rooms</div><div class=\"list\">").concat(rs.map(rowHtml).join(''), "</div>"));
  };
  var openPlain = function openPlain(n) {
    cur = null;
    editing = null;
    show("<div class=\"sh\"><h3>".concat(esc(n), "</h3>").concat(X, "</div><p class=\"small\">No TVs in the install sheet</p>"));
  };
  var openPhoto = function openPhoto(id, i) {
    var p = R[id].photos[i];
    if (!p) return;
    show("<div class=\"sh\"><h3>".concat(esc(R[id].name)).concat(p.tvl ? ' · ' + esc(p.tvl) : '', "</h3>").concat(X, "</div><div class=\"meta\">").concat(esc(p.at || ''), "</div><img class=\"big\" src=\"").concat(esc(purl(p)), "\" alt=\"Room photo\"><button class=\"btn\" style=\"width:100%;margin-top:10px\" data-r=\"").concat(esc(id), "\">Back</button>"));
  };
  var close = function close() {
    $('veil').hidden = true;
    cur = null;
    editing = null;
  };
  var setTV = /*#__PURE__*/function () {
    var _setTV = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(key, f, v, el) {
      var t, prev, st, o, doc, nm, L, _i, _Object$keys, k, _t3;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.p = _context8.n) {
          case 0:
            t = T.find(function (t) {
              return t.id === key;
            });
            if (t) {
              _context8.n = 1;
              break;
            }
            return _context8.a(2);
          case 1:
            if (db) {
              _context8.n = 2;
              break;
            }
            el && (el.checked = !v);
            return _context8.a(2);
          case 2:
            prev = tst[key];
            st = {
              del: t.del,
              inst: t.inst,
              ddel: t.ddel,
              dinst: t.dinst,
              hdmi: t.hdmi,
              hdel: t.hdel,
              dec: t.dec || '',
              ser: t.ser || '',
              cmt: t.cmt || ''
            };
            o = Object.assign({}, st);
            st[f] = v;
            if (f === 'inst' && v) st.del = true;
            if (f === 'del' && !v) st.inst = false;
            if (f === 'dinst' && v) st.ddel = true;
            if (f === 'ddel' && !v) st.dinst = false;
            if (f === 'hdmi' && v) st.hdel = true;
            if (f === 'hdel' && !v) st.hdmi = false;
            doc = Object.assign(st, {
              room: t.room,
              size: String(t.size || ''),
              serial: st.ser || t.scanSerial || t.serial || '',
              at: new Date().toISOString(),
              by: me
            });
            tst[key] = doc;
            mark('tvs', key, doc);
            if (f !== 'dec' && f !== 'ser') render();
            nm = "".concat(t.size ? t.size + '" ' : '').concat(doc.serial || 'TV');
            L = {
              del: 'delivered',
              inst: 'installed',
              ddel: 'decoder delivered',
              dinst: 'decoder installed',
              hdmi: 'HDMI plugged in',
              hdel: 'HDMI delivered',
              dec: 'decoder',
              ser: 'TV serial',
              cmt: 'comment'
            };
            _context8.p = 3;
            _context8.n = 4;
            return db.doc(P('tvs') + '/' + key).set(doc);
          case 4:
            flash('Saved');
            _i = 0, _Object$keys = Object.keys(L);
          case 5:
            if (!(_i < _Object$keys.length)) {
              _context8.n = 7;
              break;
            }
            k = _Object$keys[_i];
            if (!(o[k] !== doc[k])) {
              _context8.n = 6;
              break;
            }
            _context8.n = 6;
            return addLog(t.room, nm + ' ' + L[k], k === 'dec' || k === 'ser' || k === 'cmt' ? String(o[k]).slice(0, 120) : o[k] ? 'Yes' : 'No', k === 'dec' || k === 'ser' || k === 'cmt' ? String(doc[k]).slice(0, 120) : doc[k] ? 'Yes' : 'No');
          case 6:
            _i++;
            _context8.n = 5;
            break;
          case 7:
            _context8.n = 9;
            break;
          case 8:
            _context8.p = 8;
            _t3 = _context8.v;
            delete LOC.tvs[key];
            if (prev) tst[key] = prev;else delete tst[key];
            render();
            flash('Not saved. Check signal and try again.', 1);
          case 9:
            return _context8.a(2);
        }
      }, _callee7, null, [[3, 8]]);
    }));
    function setTV(_x8, _x9, _x0, _x1) {
      return _setTV.apply(this, arguments);
    }
    return setTV;
  }();
  var flash = function flash(m, bad) {
    var e = $('flash');
    if (!e) {
      e = document.createElement('div');
      e.id = 'flash';
      document.body.appendChild(e);
    }
    e.textContent = m;
    e.className = bad ? 'bad' : '';
    e.hidden = false;
    clearTimeout(flT);
    flT = setTimeout(function () {
      e.hidden = true;
    }, bad ? 4000 : 1200);
  };
  var addCm = /*#__PURE__*/function () {
    var _addCm = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(id, tv, btn) {
      var tx, text, at, cid, tt, doc, _t4;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.p = _context9.n) {
          case 0:
            tx = btn && btn.parentNode.querySelector('textarea') || $('cm-txt');
            text = (tx && tx.value || '').trim();
            if (!(!text || !db)) {
              _context9.n = 1;
              break;
            }
            return _context9.a(2);
          case 1:
            at = new Date().toISOString();
            cid = at.replace(/[^0-9]/g, '') + Math.random().toString(36).slice(2, 6);
            tt = tv && T.find(function (t) {
              return t.id === tv;
            });
            doc = {
              room: id,
              text: text,
              by: me,
              at: at,
              done: false
            };
            if (tv) {
              doc.tv = tv;
              doc.tvl = tt ? "TV ".concat(tt.no || '', " ").concat(tt.size ? tt.size + '"' : '').replace(/\s+/g, ' ').trim() : 'TV';
            }
            cms[cid] = doc;
            mark('comments', cid, doc);
            tx.value = '';
            render();
            _context9.p = 2;
            _context9.n = 3;
            return db.doc(P('comments') + '/' + cid).set(doc);
          case 3:
            flash('Posted');
            _context9.n = 4;
            return addLog(id, doc.tvl ? doc.tvl + ' comment' : 'Comment added', '', text.slice(0, 120));
          case 4:
            _context9.n = 6;
            break;
          case 5:
            _context9.p = 5;
            _t4 = _context9.v;
            delete LOC.comments[cid];
            delete cms[cid];
            render();
            flash('Comment not saved. Check signal.', 1);
          case 6:
            return _context9.a(2);
        }
      }, _callee8, null, [[2, 5]]);
    }));
    function addCm(_x10, _x11, _x12) {
      return _addCm.apply(this, arguments);
    }
    return addCm;
  }();
  var doneCm = /*#__PURE__*/function () {
    var _doneCm = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(cid) {
      var c, doc, _t5;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.p = _context0.n) {
          case 0:
            c = cms[cid];
            if (!(!c || !db)) {
              _context0.n = 1;
              break;
            }
            return _context0.a(2);
          case 1:
            doc = Object.assign({}, c, {
              done: true,
              doneBy: me,
              doneAt: new Date().toISOString()
            });
            cms[cid] = doc;
            mark('comments', cid, doc);
            render();
            _context0.p = 2;
            _context0.n = 3;
            return db.doc(P('comments') + '/' + cid).set(doc);
          case 3:
            flash('Marked done');
            _context0.n = 4;
            return addLog(c.room, 'Comment done', c.text.slice(0, 80), '');
          case 4:
            _context0.n = 6;
            break;
          case 5:
            _context0.p = 5;
            _t5 = _context0.v;
            delete LOC.comments[cid];
            cms[cid] = c;
            render();
            flash('Not saved. Check signal.', 1);
          case 6:
            return _context0.a(2);
        }
      }, _callee9, null, [[2, 5]]);
    }));
    function doneCm(_x13) {
      return _doneCm.apply(this, arguments);
    }
    return doneCm;
  }();
  var setView = function setView(v) {
    view = v;
    document.querySelectorAll('nav button').forEach(function (b) {
      return b.setAttribute('aria-selected', b.dataset.v === v);
    });
    document.querySelectorAll('.view').forEach(function (s) {
      return s.hidden = s.id !== 'v-' + v;
    });
    try {
      localStorage.setItem('qtc-view', v);
    } catch (e) {}
  };
  var addLog = /*#__PURE__*/function () {
    var _addLog = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(room, what, from, to) {
      var at, id, _t8;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.p = _context1.n) {
          case 0:
            if (db) {
              _context1.n = 1;
              break;
            }
            return _context1.a(2);
          case 1:
            at = new Date().toISOString();
            id = at.replace(/[^0-9]/g, '') + Math.random().toString(36).slice(2, 6);
            _context1.p = 2;
            _context1.n = 3;
            return db.doc(P('log') + '/' + id).set({
              at: at,
              by: me,
              room: room || '',
              what: what,
              from: String(from !== null && from !== void 0 ? from : ''),
              to: String(to !== null && to !== void 0 ? to : '')
            });
          case 3:
            _context1.n = 5;
            break;
          case 4:
            _context1.p = 4;
            _t8 = _context1.v;
          case 5:
            return _context1.a(2);
        }
      }, _callee0, null, [[2, 4]]);
    }));
    function addLog(_x14, _x15, _x16, _x17) {
      return _addLog.apply(this, arguments);
    }
    return addLog;
  }();
  var drawLog = function drawLog() {
    $('loginfo').textContent = "".concat(Y, " \xB7 ").concat(logs.length, " changes");
    $('loglist').innerHTML = logs.map(function (l) {
      return "<div class=\"lg\"><b>".concat(esc(l.what), "</b>").concat(l.room ? " \xB7 <a href=\"#\" data-r=\"".concat(esc(l.room), "\">").concat(esc(rn(l.room)), "</a>") : '').concat(l.from || l.to ? "<span class=\"small\">".concat(esc(l.from || '-'), " \u2192 ").concat(esc(l.to || '-'), "</span>") : '', "<span class=\"small\">").concat(esc(fmt(l.at)), " \xB7 ").concat(esc(l.by || 'Someone'), "</span></div>");
    }).join('') || '<div class="lg small">No changes yet</div>';
    loadNames();
  };
  var loadNames = /*#__PURE__*/function () {
    var _loadNames = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
      var ids, ps, _t9;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.p = _context10.n) {
          case 0:
            return _context10.a(2);
          case 1:
            ids = _toConsumableArray(new Set(logs.map(function (l) {
              return l.by;
            }).filter(function (b) {
              return b && !(b in names);
            })));
            if (ids.length) {
              _context10.n = 2;
              break;
            }
            return _context10.a(2);
          case 2:
            nmBusy = true;
            _context10.p = 3;
            _context10.n = 4;
            return user.profiles(ids);
          case 4:
            ps = _context10.v;
            ids.forEach(function (i) {
              return names[i] = ps && ps[i] && ps[i].name || 'Someone';
            });
            _context10.n = 6;
            break;
          case 5:
            _context10.p = 5;
            _t9 = _context10.v;
            ids.forEach(function (i) {
              return names[i] = 'Someone';
            });
          case 6:
            nmBusy = false;
            drawLog();
          case 7:
            return _context10.a(2);
        }
      }, _callee1, null, [[3, 5]]);
    }));
    function loadNames() {
      return _loadNames.apply(this, arguments);
    }
    return loadNames;
  }();
  // room edit
  var saveRoom = /*#__PURE__*/function () {
    var _saveRoom = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(id) {
      var r, need, dec, note, ready, ch, rd, _i2, _ch, c, _t1;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.p = _context12.n) {
          case 0:
            r = R[id];
            if (db) {
              _context12.n = 1;
              break;
            }
            $('e-msg').textContent = 'Saving needs you signed in.';
            return _context12.a(2);
          case 1:
            need = {};
            SZ.forEach(function (z) {
              var v = Math.max(0, parseInt($('e-' + z).value) || 0);
              if (v) need[z] = v;
            });
            dec = {
              in: +$('e-din').value || 0,
              todo: +$('e-dtodo').value || 0,
              spare: +$('e-dspare').value || 0
            };
            note = $('e-note').value.trim();
            ready = $('e-ready') ? $('e-ready').checked : false;
            ch = [];
            SZ.forEach(function (z) {
              if ((+r.need[z] || 0) !== (need[z] || 0)) ch.push(["".concat(z, "\" needed"), +r.need[z] || 0, need[z] || 0]);
            });
            [['in', 'Decoders in'], ['todo', 'Decoders to do'], ['spare', 'Spare decoders']].forEach(function (_ref14) {
              var _ref15 = _slicedToArray(_ref14, 2),
                k = _ref15[0],
                l = _ref15[1];
              if ((+(r.dec || {})[k] || 0) !== dec[k]) ch.push([l, +(r.dec || {})[k] || 0, dec[k]]);
            });
            if ((r.note || '') !== note) ch.push(['Notes', r.note || '', note]);
            if (r.ready !== ready) ch.push(['Room ready', r.ready ? 'Yes' : 'No', ready ? 'Yes' : 'No']);
            if (ch.length) {
              _context12.n = 2;
              break;
            }
            return _context12.a(2);
          case 2:
            $('e-msg').textContent = 'Saving…';
            _context12.p = 3;
            rd = {
              need: need,
              dec: dec,
              note: note,
              ready: ready,
              photos: r.photos,
              at: new Date().toISOString(),
              by: me
            };
            ov[id] = rd;
            mark('rooms', id, rd);
            _context12.n = 4;
            return db.doc(P('rooms') + '/' + id).set(rd);
          case 4:
            $('e-msg') && ($('e-msg').textContent = 'Saved');
            _i2 = 0, _ch = ch;
          case 5:
            if (!(_i2 < _ch.length)) {
              _context12.n = 7;
              break;
            }
            c = _ch[_i2];
            _context12.n = 6;
            return addLog.apply(void 0, [id].concat(_toConsumableArray(c)));
          case 6:
            _i2++;
            _context12.n = 5;
            break;
          case 7:
            render();
            _context12.n = 9;
            break;
          case 8:
            _context12.p = 8;
            _t1 = _context12.v;
            $('e-msg') && ($('e-msg').textContent = 'Not saved. Check signal and try again.');
          case 9:
            return _context12.a(2);
        }
      }, _callee11, null, [[3, 8]]);
    }));
    function saveRoom(_x18) {
      return _saveRoom.apply(this, arguments);
    }
    return saveRoom;
  }(); // photos
  var removePhoto = /*#__PURE__*/function () {
    var _removePhoto = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(id, i) {
      var r, p, photos, _t11, _t12, _t13;
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.p = _context14.n) {
          case 0:
            r = R[id];
            p = r.photos[i];
            if (!(!p || !db)) {
              _context14.n = 1;
              break;
            }
            return _context14.a(2);
          case 1:
            photos = r.photos.filter(function (x, j) {
              return j !== i;
            });
            _context14.p = 2;
            _context14.n = 3;
            return db.doc(P('rooms') + '/' + id).set({
              need: r.need,
              dec: r.dec,
              note: r.note || '',
              ready: r.ready,
              photos: photos,
              at: new Date().toISOString(),
              by: me
            });
          case 3:
            ov[id] = _objectSpread(_objectSpread({}, ov[id] || {}), {}, {
              photos: photos
            });
            _context14.n = 4;
            return addLog(id, 'Photo removed', '', "".concat(photos.length, " photos"));
          case 4:
            _context14.p = 4;
            _t11 = assets;
            if (!_t11) {
              _context14.n = 5;
              break;
            }
            _context14.n = 5;
            return assets.delete(p.id);
          case 5:
            _context14.n = 7;
            break;
          case 6:
            _context14.p = 6;
            _t12 = _context14.v;
          case 7:
            buildRooms();
            openEdit(id);
            _context14.n = 9;
            break;
          case 8:
            _context14.p = 8;
            _t13 = _context14.v;
            $('e-msg').textContent = 'Not removed.';
          case 9:
            return _context14.a(2);
        }
      }, _callee13, null, [[4, 6], [2, 8]]);
    }));
    function removePhoto(_x20, _x21) {
      return _removePhoto.apply(this, arguments);
    }
    return removePhoto;
  }();
  var shrink = /*#__PURE__*/function () {
    var _shrink = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(f) {
      var img, sc, c, _t14;
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.p = _context15.n) {
          case 0:
            _context15.p = 0;
            _context15.n = 1;
            return loadImg(f);
          case 1:
            img = _context15.v;
            sc = Math.min(1, 1600 / Math.max(img.width, img.height));
            c = document.createElement('canvas');
            c.width = Math.round(img.width * sc);
            c.height = Math.round(img.height * sc);
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            _context15.n = 2;
            return new Promise(function (ok, no) {
              return c.toBlob(function (b) {
                return b ? ok(b) : no();
              }, 'image/jpeg', .82);
            });
          case 2:
            return _context15.a(2, _context15.v);
          case 3:
            _context15.p = 3;
            _t14 = _context15.v;
            return _context15.a(2, f);
        }
      }, _callee14, null, [[0, 3]]);
    }));
    function shrink(_x22) {
      return _shrink.apply(this, arguments);
    }
    return shrink;
  }(); // scan sheet
  var fillRooms = function fillRooms(sel) {
    $('s-room').innerHTML = _toConsumableArray(new Set(D.rooms.map(function (r) {
      return r.area;
    }))).map(function (a) {
      return "<optgroup label=\"".concat(esc(a), "\">").concat(D.rooms.filter(function (r) {
        return r.area === a;
      }).map(function (r) {
        return "<option value=\"".concat(esc(r.id), "\">").concat(esc(r.name), "</option>");
      }).join(''), "</optgroup>");
    }).join('');
    $('s-room').value = sel || 'unassigned';
  };
  var openScan = function openScan() {
    var o = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    fillRooms(o.room);
    $('s-ser').value = o.serial || '';
    $('s-size').value = o.size ? String(o.size) : '';
    $('s-spot').value = o.spot || '';
    $('s-dec').value = o.decoder || '';
    $('s-msg').textContent = '';
    $('d-msg').textContent = '';
    $('s-res').textContent = dbOk ? '' : "Saving needs you signed in. Scans won\u2019t be kept right now.";
    $('sveil').hidden = false;
    if (o.serial) matchMsg();
  };
  var matchMsg = function matchMsg() {
    var s = $('s-ser').value;
    var t = s && D.tvs.find(function (t) {
      return hit(t.serial, s) || hit(t.box, s);
    });
    if (t) {
      $('s-msg').textContent = "Sheet: ".concat(t.size, "\" \xB7 ").concat(rn(t.room)).concat(t.spot ? ' · No ' + t.spot : '');
      if (!$('s-size').value) $('s-size').value = String(t.size);
      if ($('s-room').value === 'unassigned' && t.room !== 'unassigned') $('s-room').value = t.room;
      if (!$('s-spot').value && t.spot) $('s-spot').value = t.spot;
    } else $('s-msg').textContent = s ? 'Not in sheet. Saves as new.' : '';
  };
  var readCode = /*#__PURE__*/function () {
    var _readCode = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(inp, out, msg, after) {
      var f, txt, _t15;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.p = _context16.n) {
          case 0:
            f = inp.files[0];
            inp.value = '';
            if (f) {
              _context16.n = 1;
              break;
            }
            return _context16.a(2);
          case 1:
            $(msg).textContent = 'Reading barcode…';
            _context16.p = 2;
            _context16.n = 3;
            return decode(f);
          case 3:
            txt = _context16.v;
            $(out).value = txt;
            $(msg).textContent = 'Read ' + txt;
            after && after();
            _context16.n = 5;
            break;
          case 4:
            _context16.p = 4;
            _t15 = _context16.v;
            $(msg).textContent = 'No barcode found. Get closer, fill the frame, or type it.';
          case 5:
            return _context16.a(2);
        }
      }, _callee15, null, [[2, 4]]);
    }));
    function readCode(_x23, _x24, _x25, _x26) {
      return _readCode.apply(this, arguments);
    }
    return readCode;
  }();
  var loadImg = function loadImg(f) {
    return new Promise(function (ok, no) {
      var i = new Image();
      i.onload = function () {
        return ok(i);
      };
      i.onerror = no;
      i.src = URL.createObjectURL(f);
    });
  };
  var decode = /*#__PURE__*/function () {
    var _decode = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(f) {
      var img, bd, r, Z, hints, rd, _i3, _arr, max, _i4, _arr2, rot, c, sc, w, h, x, bm, _t16, _t17;
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.p = _context17.n) {
          case 0:
            _context17.n = 1;
            return loadImg(f);
          case 1:
            img = _context17.v;
            if (!('BarcodeDetector' in window)) {
              _context17.n = 6;
              break;
            }
            _context17.p = 2;
            bd = new BarcodeDetector();
            _context17.n = 3;
            return bd.detect(img);
          case 3:
            r = _context17.v;
            if (!r[0]) {
              _context17.n = 4;
              break;
            }
            return _context17.a(2, r[0].rawValue.trim());
          case 4:
            _context17.n = 6;
            break;
          case 5:
            _context17.p = 5;
            _t16 = _context17.v;
          case 6:
            if (window.ZXing) {
              _context17.n = 7;
              break;
            }
            throw 0;
          case 7:
            Z = window.ZXing;
            hints = new Map();
            hints.set(Z.DecodeHintType.TRY_HARDER, true);
            rd = new Z.MultiFormatReader();
            rd.setHints(hints);
            _i3 = 0, _arr = [1600, 1000, 2400];
          case 8:
            if (!(_i3 < _arr.length)) {
              _context17.n = 14;
              break;
            }
            max = _arr[_i3];
            _i4 = 0, _arr2 = [0, 90];
          case 9:
            if (!(_i4 < _arr2.length)) {
              _context17.n = 13;
              break;
            }
            rot = _arr2[_i4];
            c = document.createElement('canvas');
            sc = Math.min(1, max / Math.max(img.width, img.height));
            w = Math.round(img.width * sc), h = Math.round(img.height * sc);
            c.width = rot ? h : w;
            c.height = rot ? w : h;
            x = c.getContext('2d');
            if (rot) {
              x.translate(h, 0);
              x.rotate(Math.PI / 2);
            }
            x.drawImage(img, 0, 0, w, h);
            _context17.p = 10;
            bm = new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(c)));
            return _context17.a(2, rd.decode(bm).getText().trim());
          case 11:
            _context17.p = 11;
            _t17 = _context17.v;
            _context17.n = 12;
            return new Promise(function (r) {
              return setTimeout(r, 0);
            });
          case 12:
            _i4++;
            _context17.n = 9;
            break;
          case 13:
            _i3++;
            _context17.n = 8;
            break;
          case 14:
            throw 0;
          case 15:
            return _context17.a(2);
        }
      }, _callee16, null, [[10, 11], [2, 5]]);
    }));
    function decode(_x27) {
      return _decode.apply(this, arguments);
    }
    return decode;
  }();
  var delScan = /*#__PURE__*/function () {
    var _delScan = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(id) {
      var s, _t19, _t20;
      return _regenerator().w(function (_context19) {
        while (1) switch (_context19.p = _context19.n) {
          case 0:
            if (db) {
              _context19.n = 1;
              break;
            }
            return _context19.a(2);
          case 1:
            s = scans[id];
            _context19.p = 2;
            _context19.n = 3;
            return db.doc(P('scans') + '/' + id).delete();
          case 3:
            delete scans[id];
            _t19 = s;
            if (!_t19) {
              _context19.n = 4;
              break;
            }
            _context19.n = 4;
            return addLog(s.room, "".concat(s.serial, " check-in undone"), rn(s.room), '');
          case 4:
            render();
            _context19.n = 6;
            break;
          case 5:
            _context19.p = 5;
            _t20 = _context19.v;
          case 6:
            return _context19.a(2);
        }
      }, _callee18, null, [[2, 5]]);
    }));
    function delScan(_x28) {
      return _delScan.apply(this, arguments);
    }
    return delScan;
  }();
  // years
  var drawYears = function drawYears() {
    var ys = _toConsumableArray(new Set([].concat(_toConsumableArray(years), [Y]))).sort();
    $('yr').innerHTML = ys.map(function (y) {
      return "<option".concat(y === Y ? ' selected' : '', ">").concat(esc(y), "</option>");
    }).join('');
    $('newyr').textContent = 'Start ' + (_callSpread(Math.max, Math, _toConsumableArray(ys.map(Number))) + 1);
  };
  var subscribe = function subscribe() {
    subs.forEach(function (u) {
      try {
        typeof u === 'function' && u();
      } catch (e) {}
    });
    subs = [];
    if (!db) return;
    var tm = setTimeout(function () {
      if (!dbOk) $('stats').insertAdjacentHTML('beforeend', '<span class="small" style="color:#fff">Saved data not reached yet</span>');
    }, 10000);
    var fail = function fail() {
      clearTimeout(tm);
      dbOk = false;
      render();
    };
    subs.push(db.collection(P('scans')).onSnapshot(function (s) {
      clearTimeout(tm);
      dbOk = true;
      scans = {};
      s.docs.forEach(function (d) {
        scans[d.id] = d.data();
      });
      render();
    }, fail));
    subs.push(db.collection(P('tvs')).onSnapshot(function (s) {
      var o = {};
      s.docs.forEach(function (d) {
        o[d.id] = d.data();
      });
      tst = keep('tvs', o);
      render();
    }, fail));
    subs.push(db.collection(P('rooms')).onSnapshot(function (s) {
      var o = {};
      s.docs.forEach(function (d) {
        o[d.id] = d.data();
      });
      ov = keep('rooms', o);
      render();
    }, fail));
    subs.push(db.collection(P('comments')).onSnapshot(function (s) {
      var o = {};
      s.docs.forEach(function (d) {
        o[d.id] = d.data();
      });
      cms = keep('comments', o);
      render();
    }, function () {}));
    subs.push(db.collection(P('log')).orderBy('at', 'desc').limit(400).onSnapshot(function (s) {
      logs = s.docs.map(function (d) {
        return d.data();
      });
      drawLog();
    }, function () {}));
  };
  var startDb = /*#__PURE__*/function () {
    var _startDb = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21() {
      return _regenerator().w(function (_context22) {
        while (1) switch (_context22.n) {
          case 0:
            db = window.QTCDB ? window.QTCDB() : null;
            if (db) {
              _context22.n = 1;
              break;
            }
            render();
            return _context22.a(2);
          case 1:
            assets = window.QTCUP || null;
            db.collection('years').onSnapshot(function (s) {
              years = _toConsumableArray(new Set(['2027'].concat(_toConsumableArray(s.docs.map(function (d) {
                return d.id;
              })))));
              drawYears();
            }, function () {});
            subscribe();
            render();
          case 2:
            return _context22.a(2);
        }
      }, _callee21);
    }));
    function startDb() {
      return _startDb.apply(this, arguments);
    }
    return startDb;
  }();
  var login = function login() {
    var nm = '',
      pc = '';
    try {
      nm = localStorage.getItem('qtc-name') || '';
      pc = localStorage.getItem('qtc-pass') || '';
    } catch (e) {}
    if (nm && pc) {
      me = nm;
      window.QTCPASS = pc;
      $('who').textContent = nm;
      return Promise.resolve();
    }
    return new Promise(function (ok) {
      $('lg').hidden = false;
      $('lg-name').value = nm;
      $('lg-go').onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22() {
        var n, p, _t23;
        return _regenerator().w(function (_context23) {
          while (1) switch (_context23.p = _context23.n) {
            case 0:
              n = $('lg-name').value.trim(), p = $('lg-pass').value.trim();
              if (!(!n || !p)) {
                _context23.n = 1;
                break;
              }
              $('lg-msg').textContent = 'Add your name and the passcode';
              return _context23.a(2);
            case 1:
              $('lg-msg').textContent = 'Checking…';
              window.QTCPASS = p;
              _context23.p = 2;
              if (!window.QTCCHECK) {
                _context23.n = 3;
                break;
              }
              _context23.n = 3;
              return window.QTCCHECK(p);
            case 3:
              _context23.n = 5;
              break;
            case 4:
              _context23.p = 4;
              _t23 = _context23.v;
              $('lg-msg').textContent = 'Wrong passcode';
              return _context23.a(2);
            case 5:
              try {
                localStorage.setItem('qtc-name', n);
                localStorage.setItem('qtc-pass', p);
              } catch (e) {}
              me = n;
              $('who').textContent = n;
              $('lg').hidden = true;
              ok();
            case 6:
              return _context23.a(2);
          }
        }, _callee22, null, [[2, 4]]);
      }));
    });
  };
  var $ = function $(i) {
    return document.getElementById(i);
  };
  var esc = function esc(s) {
    return String(s !== null && s !== void 0 ? s : '').replace(/[&<>"']/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c];
    });
  };
  var SZ = ['75', '55', '50', '43', '32', '24'];
  var LOC = {
    tvs: {},
    rooms: {},
    comments: {}
  };
  var D = {
      rooms: [],
      tvs: []
    },
    B = {},
    R = {},
    scans = {},
    ov = {},
    tst = {},
    cms = {},
    logs = [],
    years = ['2027'],
    Y = '2027',
    db = null,
    dbOk = false,
    assets = null,
    user = null,
    me = '',
    names = {},
    cur = null,
    editing = null,
    view = 'l1',
    subs = [];
  try {
    var y = localStorage.getItem('qtc-year');
    if (y && /^\d{4}$/.test(y)) Y = y;
  } catch (e) {}
  var zoom = {
    l1: 1,
    site: 1
  };
  var HL1 = [{
    n: 'Gym',
    r: 'gymnasium',
    x: 17.3,
    y: 5.3,
    w: 19.1,
    h: 16.3
  }, {
    n: 'Press Conference',
    x: 38.7,
    y: 4.9,
    w: 4.9,
    h: 16.7
  }, {
    n: 'Player Entry',
    r: 'player-entry-walk-on-to-pra',
    x: 43.8,
    y: 4.9,
    w: 5.0,
    h: 16.3
  }, {
    n: 'Function Room',
    x: 63.0,
    y: 3.0,
    w: 25.4,
    h: 17.0
  }, {
    n: 'Laundry',
    x: 88.6,
    y: 3.0,
    w: 3.6,
    h: 15.2
  }, {
    n: 'Undercroft',
    x: 42.2,
    y: 25.8,
    w: 19.7,
    h: 12.1
  }, {
    n: 'Storage',
    x: 11.3,
    y: 44.7,
    w: 4.0,
    h: 7.6
  }, {
    n: 'Clean',
    x: 11.6,
    y: 52.4,
    w: 2.6,
    h: 5.2
  }, {
    n: 'Doping',
    r: 'anti-doping',
    x: 14.2,
    y: 52.7,
    w: 3.5,
    h: 5.3
  }, {
    n: 'Doctor',
    r: 'doctors-room',
    x: 17.6,
    y: 52.7,
    w: 2.9,
    h: 5.3
  }, {
    n: 'Storage',
    x: 20.5,
    y: 52.3,
    w: 3.5,
    h: 5.3
  }, {
    n: 'IDS',
    x: 27.5,
    y: 48.6,
    w: 5.6,
    h: 3.6
  }, {
    n: 'Media Tech',
    x: 26.6,
    y: 52.3,
    w: 5.9,
    h: 5.3
  }, {
    n: 'Female Physio',
    r: 'private-physio-room',
    g: 1,
    x: 6.5,
    y: 59.8,
    w: 6.8,
    h: 8.7
  }, {
    n: 'Male Physio',
    r: 'private-physio-room',
    g: 1,
    x: 13.3,
    y: 59.8,
    w: 9.2,
    h: 8.7
  }, {
    n: 'Female Coach',
    r: 'female-training-room',
    g: 1,
    x: 26.3,
    y: 59.8,
    w: 4.8,
    h: 5.7
  }, {
    n: 'Male Coach',
    r: 'male-training-room',
    g: 1,
    x: 26.6,
    y: 65.7,
    w: 4.5,
    h: 6.4
  }, {
    n: 'Ch7',
    x: 26.9,
    y: 72.3,
    w: 4.3,
    h: 3.0
  }, {
    n: 'Hawk Eye',
    x: 26.9,
    y: 75.5,
    w: 6.1,
    h: 5.2
  }, {
    n: 'Electrical and Comms',
    x: 13.6,
    y: 75.8,
    w: 7.8,
    h: 3.4
  }, {
    n: 'Female Lockers',
    r: 'wta-locker-room',
    x: 7.8,
    y: 79.3,
    w: 5.8,
    h: 10.8
  }, {
    n: 'Male Lockers',
    r: 'atp-locker-room',
    x: 14.2,
    y: 79.3,
    w: 9.2,
    h: 10.8
  }, {
    n: 'Ch7 Interview',
    r: 'broadcast-interview-room',
    g: 1,
    x: 26.9,
    y: 87.7,
    w: 6.1,
    h: 4.8
  }, {
    n: 'Storage',
    x: 72.8,
    y: 52.3,
    w: 5.2,
    h: 7.6
  }, {
    n: 'Storage',
    x: 81.8,
    y: 18.9,
    w: 10.7,
    h: 13.6
  }, {
    n: 'Storage',
    x: 81.8,
    y: 33.3,
    w: 11.3,
    h: 11.4
  }, {
    n: 'Lunch Room',
    x: 87.0,
    y: 45.1,
    w: 3.8,
    h: 3.6
  }, {
    n: 'Office',
    x: 90.9,
    y: 45.1,
    w: 3.4,
    h: 6.6
  }, {
    n: 'Store',
    x: 90.9,
    y: 51.9,
    w: 3.6,
    h: 2.8
  }];
  var HSITE = [{
    n: 'Front Entry',
    a: 'Front Entry',
    x: 41,
    y: 21,
    w: 30,
    h: 8.5
  }, {
    n: 'Podium',
    a: 'Podium',
    x: 49,
    y: 33,
    w: 22,
    h: 30
  }, {
    n: 'Cafe',
    r: 'baseline-cafe',
    g: 1,
    x: 43.5,
    y: 29.5,
    w: 6.5,
    h: 8.5
  }];
  var CK = function CK(t, f, l) {
    return "<label class=\"ck2".concat(t[f] ? ' on' : '', "\"><input type=\"checkbox\" data-tk=\"").concat(esc(t.id), "\" data-f=\"").concat(f, "\" ").concat(t[f] ? 'checked' : '', " ").concat(t.flags.includes('perm') && (f === 'inst' || f === 'del') ? 'disabled' : '', "> ").concat(l, "</label>");
  };
  var FL = {
    dup: ['Same serial twice', 'bad'],
    notv: ['No TV', 'bad'],
    box: ['Box serial differs', ''],
    unassigned: ['No room', ''],
    twin: ['Two on one spot', ''],
    guess: ['Room match is a guess', 'g'],
    perm: ['Permanent', 'ok'],
    scan: ['Scanned', 'ok'],
    new: ['Not in sheet', '']
  };
  var ST = {
    g: 'Ready',
    o: 'Part done',
    r: 'Empty',
    none: 'No TVs'
  };
  var norm = function norm(s) {
    return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  };
  var P = function P(c) {
    return "years/".concat(Y, "/").concat(c);
  };
  var T = [];
  var sum = function sum(o) {
    return Object.values(o || {}).reduce(function (a, b) {
      return a + (+b || 0);
    }, 0);
  };
  var cmLines = function cmLines(t) {
    return String(t.cmt || '').split(/\r?\n/).map(function (x) {
      return x.trim();
    }).filter(Boolean);
  };
  var purl = function purl(p) {
    return p.url && /^https:\/\//.test(p.url) ? p.url : '';
  };
  var X = '<button class="x" data-close aria-label="Close">×</button>';
  $('veil').addEventListener('change', function (e) {
    var c = e.target.closest('[data-tk]');
    if (c) setTV(c.dataset.tk, c.dataset.f, c.checked, c);
  });
  var flT = 0;
  $('veil').addEventListener('change', function (e) {
    var d = e.target.closest('[data-dec]');
    if (d) return setTV(d.dataset.dec, 'dec', d.value.trim());
    var sr = e.target.closest('[data-ser]');
    if (sr) return setTV(sr.dataset.ser, 'ser', sr.value.trim());
    var ef = e.target.closest('[data-ef]');
    if (ef) return saveRoom(editing);
  });
  $('veil').addEventListener('focusout', function () {
    setTimeout(function () {
      if (pend && !typing()) render();
    }, 300);
  });
  var pend = false;
  var typing = function typing() {
    var a = document.activeElement;
    return !!(a && $('veil').contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== 'checkbox');
  };
  $('veil').addEventListener('click', function (e) {
    if (e.target.id === 'veil' || e.target.closest('[data-close]')) return close();
    var rm = e.target.closest('[data-phrm]');
    if (rm) {
      e.stopPropagation();
      return removePhoto(editing, +rm.dataset.phrm);
    }
    var ph = e.target.closest('[data-ph]');
    if (ph) return openPhoto(cur, +ph.dataset.ph);
    var ed = e.target.closest('[data-edit]');
    if (ed) return openEdit(ed.dataset.edit);
    var ap = e.target.closest('[data-addph]');
    if (ap) {
      photoRoom = ap.dataset.addph;
      photoTv = ap.dataset.phtv || '';
      photoNo = (T.find(function (t) {
        return t.id === photoTv;
      }) || {}).no || '';
      return $('p-file').click();
    }
    var r = e.target.closest('[data-r]');
    if (r) return openRoom(r.dataset.r);
    var sr = e.target.closest('[data-scanroom]');
    if (sr) return openScan({
      room: sr.dataset.scanroom
    });
    var sc = e.target.closest('[data-scan]');
    if (sc) {
      var t = T.find(function (t) {
        return t.id === sc.dataset.scan;
      });
      return openScan({
        room: t.room,
        size: t.size,
        serial: t.scanSerial || t.serial,
        spot: t.spot,
        decoder: t.decoder
      });
    }
    var ta = e.target.closest('[data-tvadd]');
    if (ta) {
      var tx = ta.parentNode.querySelector('textarea');
      var v = (tx.value || '').trim().replace(/\s*\n\s*/g, ' ');
      if (!v) return;
      var _t6 = T.find(function (t) {
        return t.id === ta.dataset.tvadd;
      });
      if (!_t6) return;
      tx.value = '';
      var d = new Date();
      return setTV(_t6.id, 'cmt', cmLines(_t6).concat("".concat(v, " (").concat(me, ", ").concat(d.getDate(), " ").concat(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()], ")")).join('\n'));
    }
    var td = e.target.closest('[data-tvdone]');
    if (td) {
      var _t7 = T.find(function (t) {
        return t.id === td.dataset.tvdone;
      });
      if (!_t7) return;
      return setTV(_t7.id, 'cmt', cmLines(_t7).filter(function (x, i) {
        return i !== +td.dataset.i;
      }).join('\n'));
    }
    var ca = e.target.closest('[data-cmadd]');
    if (ca) return addCm(ca.dataset.cmadd, ca.dataset.tv || '', ca);
    var cd = e.target.closest('[data-cmdone]');
    if (cd) return doneCm(cd.dataset.cmdone);
    var dl = e.target.closest('[data-del]');
    if (dl) return delScan(dl.dataset.del);
  });
  document.addEventListener('click', function (e) {
    var r = e.target.closest('#roomlist [data-r],#issuelist [data-r],#loglist [data-r]');
    if (r) openRoom(r.dataset.r);
  });
  document.querySelectorAll('nav button').forEach(function (b) {
    return b.onclick = function () {
      return setView(b.dataset.v);
    };
  });
  document.querySelectorAll('[data-z]').forEach(function (b) {
    return b.onclick = function () {
      var k = b.closest('.view').id.slice(2);
      zoom[k] = Math.max(1, Math.min(4, zoom[k] + +b.dataset.z));
      $('m-' + k).style.width = zoom[k] * 100 + '%';
    };
  });
  $('q').addEventListener('input', drawRooms);
  // change log
  var now = function now() {
    var d = new Date(),
      p = function p(n) {
        return String(n).padStart(2, '0');
      };
    return "".concat(d.getFullYear(), "-").concat(p(d.getMonth() + 1), "-").concat(p(d.getDate()), " ").concat(p(d.getHours()), ":").concat(p(d.getMinutes()));
  };
  var rn = function rn(id) {
    return (R[id] || {}).name || id || '';
  };
  var fmt = function fmt(iso) {
    var d = new Date(iso);
    return isNaN(d) ? '' : d.toLocaleString([], {
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit'
    });
  };
  var nmBusy = false;
  $('copylog').onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
    var L, _t0;
    return _regenerator().w(function (_context11) {
      while (1) switch (_context11.p = _context11.n) {
        case 0:
          L = ['Time\tWho\tRoom\tChange\tFrom\tTo'].concat(_toConsumableArray(logs.map(function (l) {
            return [fmt(l.at), l.by || '', rn(l.room), l.what, l.from, l.to].join('\t');
          })));
          _context11.p = 1;
          _context11.n = 2;
          return navigator.clipboard.writeText(L.join('\n'));
        case 2:
          $('logmsg').textContent = "Copied ".concat(L.length - 1, " changes");
          _context11.n = 4;
          break;
        case 3:
          _context11.p = 3;
          _t0 = _context11.v;
          $('logmsg').textContent = 'Copy blocked here';
        case 4:
          return _context11.a(2);
      }
    }, _callee10, null, [[1, 3]]);
  }));
  var photoRoom = null,
    photoTv = '',
    photoNo = '';
  $('p-file').onchange = /*#__PURE__*/function () {
    var _ref16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(e) {
      var f, id, ptv, pno, m, blob, a, r, np, photos, m2, _t10;
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.p = _context13.n) {
          case 0:
            f = e.target.files[0];
            e.target.value = '';
            id = photoRoom, ptv = photoTv, pno = photoNo;
            if (!(!f || !id || !assets)) {
              _context13.n = 1;
              break;
            }
            return _context13.a(2);
          case 1:
            m = $('r-msg');
            m && (m.textContent = 'Uploading photo…');
            _context13.p = 2;
            _context13.n = 3;
            return shrink(f);
          case 3:
            blob = _context13.v;
            _context13.n = 4;
            return assets.upload(blob);
          case 4:
            a = _context13.v;
            r = R[id];
            np = {
              id: a.id,
              url: a.url,
              at: now(),
              by: me
            };
            if (ptv) {
              np.tv = ptv;
              np.tvl = 'TV ' + pno;
            }
            photos = [].concat(_toConsumableArray(r.photos), [np]);
            _context13.n = 5;
            return db.doc(P('rooms') + '/' + id).set({
              need: r.need,
              dec: r.dec,
              note: r.note || '',
              ready: r.ready,
              photos: photos,
              at: new Date().toISOString(),
              by: me
            });
          case 5:
            ov[id] = _objectSpread(_objectSpread({}, ov[id] || {}), {}, {
              need: r.need,
              dec: r.dec,
              note: r.note || '',
              ready: r.ready,
              photos: photos
            });
            _context13.n = 6;
            return addLog(id, ptv ? 'TV ' + pno + ' photo added' : 'Photo added', '', "".concat(photos.length, " photos"));
          case 6:
            flash('Photo saved');
            render();
            _context13.n = 8;
            break;
          case 7:
            _context13.p = 7;
            _t10 = _context13.v;
            m2 = $('r-msg');
            m2 && (m2.textContent = 'Photo not saved. ' + (_t10 && _t10.message || ''));
          case 8:
            return _context13.a(2);
        }
      }, _callee12, null, [[2, 7]]);
    }));
    return function (_x19) {
      return _ref16.apply(this, arguments);
    };
  }();
  $('fab').onclick = function () {
    return openScan({
      room: cur || ''
    });
  };
  $('sx').onclick = function () {
    return $('sveil').hidden = true;
  };
  $('sveil').addEventListener('click', function (e) {
    if (e.target.id === 'sveil') $('sveil').hidden = true;
  });
  $('s-ser').addEventListener('change', matchMsg);
  $('s-cam').onclick = function () {
    return $('s-file').click();
  };
  $('d-cam').onclick = function () {
    return $('d-file').click();
  };
  $('s-file').onchange = function (e) {
    return readCode(e.target, 's-ser', 's-msg', matchMsg);
  };
  $('d-file').onchange = function (e) {
    return readCode(e.target, 's-dec', 'd-msg');
  };
  $('s-save').onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17() {
    var serial, id, doc, old, t, key, d2, f, _i5, _f, _f$_i, k, l, fn, _t18;
    return _regenerator().w(function (_context18) {
      while (1) switch (_context18.p = _context18.n) {
        case 0:
          serial = $('s-ser').value.trim();
          if (serial) {
            _context18.n = 1;
            break;
          }
          $('s-res').textContent = 'Add a serial first';
          return _context18.a(2);
        case 1:
          id = norm(serial).slice(0, 180);
          doc = {
            serial: serial,
            room: $('s-room').value,
            size: $('s-size').value,
            spot: $('s-spot').value.trim(),
            decoder: $('s-dec').value.trim(),
            at: now(),
            by: me
          };
          if (db) {
            _context18.n = 2;
            break;
          }
          $('s-res').textContent = 'Saving needs you signed in.';
          return _context18.a(2);
        case 2:
          old = scans[id];
          t = !old && D.tvs.find(function (t) {
            return hit(t.serial, serial) || hit(t.box, serial);
          });
          $('s-res').textContent = 'Saving…';
          _context18.p = 3;
          _context18.n = 4;
          return db.doc(P('scans') + '/' + id).set(doc);
        case 4:
          scans[id] = doc;
          if (old) {
            _context18.n = 8;
            break;
          }
          _context18.n = 5;
          return addLog(doc.room, "".concat(doc.size ? doc.size + '" ' : '').concat(serial, " scanned"), t ? rn(t.room) : 'New', rn(doc.room) + (doc.spot ? ' · ' + doc.spot : ''));
        case 5:
          key = t ? t.id : 'scan-' + id;
          if ((tst[key] || {}).del) {
            _context18.n = 7;
            break;
          }
          d2 = _objectSpread(_objectSpread({}, tst[key] || {}), {}, {
            del: true,
            inst: !!(tst[key] || {}).inst,
            room: doc.room,
            size: String(doc.size || ''),
            serial: serial,
            at: new Date().toISOString(),
            by: me
          });
          _context18.n = 6;
          return db.doc(P('tvs') + '/' + key).set(d2);
        case 6:
          tst[key] = d2;
          _context18.n = 7;
          return addLog(doc.room, "".concat(doc.size ? doc.size + '" ' : '').concat(serial, " delivered"), 'No', 'Yes');
        case 7:
          _context18.n = 11;
          break;
        case 8:
          f = [['room', 'Room', rn], ['size', 'Size'], ['spot', 'Spot'], ['decoder', 'Decoder']];
          _i5 = 0, _f = f;
        case 9:
          if (!(_i5 < _f.length)) {
            _context18.n = 11;
            break;
          }
          _f$_i = _slicedToArray(_f[_i5], 3), k = _f$_i[0], l = _f$_i[1], fn = _f$_i[2];
          if (!(String(old[k] || '') !== String(doc[k] || ''))) {
            _context18.n = 10;
            break;
          }
          _context18.n = 10;
          return addLog(doc.room, "".concat(serial, " ").concat(l), fn ? fn(old[k]) : old[k], fn ? fn(doc[k]) : doc[k]);
        case 10:
          _i5++;
          _context18.n = 9;
          break;
        case 11:
          $('s-res').textContent = 'Saved';
          render();
          setTimeout(function () {
            $('sveil').hidden = true;
          }, 600);
          _context18.n = 13;
          break;
        case 12:
          _context18.p = 12;
          _t18 = _context18.v;
          $('s-res').textContent = 'Not saved. Try again.';
        case 13:
          return _context18.a(2);
      }
    }, _callee17, null, [[3, 12]]);
  }));
  $('copy').onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19() {
    var lines, _t21;
    return _regenerator().w(function (_context20) {
      while (1) switch (_context20.p = _context20.n) {
        case 0:
          lines = ['Serial\tSize\tRoom\tSpot\tDecoder\tTime'].concat(_toConsumableArray(Object.values(scans).map(function (s) {
            return [s.serial, s.size, rn(s.room), s.spot, s.decoder, s.at].join('\t');
          })));
          _context20.p = 1;
          _context20.n = 2;
          return navigator.clipboard.writeText(lines.join('\n'));
        case 2:
          $('copymsg').textContent = "Copied ".concat(lines.length - 1, " scans");
          _context20.n = 4;
          break;
        case 3:
          _context20.p = 3;
          _t21 = _context20.v;
          $('copymsg').textContent = 'Copy blocked here';
        case 4:
          return _context20.a(2);
      }
    }, _callee19, null, [[1, 3]]);
  }));
  $('yr').onchange = function () {
    Y = $('yr').value;
    try {
      localStorage.setItem('qtc-year', Y);
    } catch (e) {}
    scans = {};
    ov = {};
    tst = {};
    cms = {};
    logs = [];
    render();
    subscribe();
  };
  var yrArm = 0;
  $('newyr').onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20() {
    var ny, _i6, _Object$entries, _Object$entries$_i, id, o, from, _t22;
    return _regenerator().w(function (_context21) {
      while (1) switch (_context21.p = _context21.n) {
        case 0:
          if (db) {
            _context21.n = 1;
            break;
          }
          $('logmsg').textContent = 'Needs you signed in.';
          return _context21.a(2);
        case 1:
          ny = String(_callSpread(Math.max, Math, _toConsumableArray(years.map(Number)).concat([+Y])) + 1);
          if (!(Date.now() - yrArm > 5000)) {
            _context21.n = 2;
            break;
          }
          yrArm = Date.now();
          $('logmsg').textContent = "Tap again to start ".concat(ny, ". Room counts and notes carry over. Ticks, scans and photos start fresh. ").concat(Y, " stays as it is.");
          return _context21.a(2);
        case 2:
          yrArm = 0;
          $('logmsg').textContent = 'Starting ' + ny + '…';
          _context21.p = 3;
          _context21.n = 4;
          return db.doc('years/' + ny).set({
            from: Y,
            at: new Date().toISOString(),
            by: me
          });
        case 4:
          _i6 = 0, _Object$entries = Object.entries(ov);
        case 5:
          if (!(_i6 < _Object$entries.length)) {
            _context21.n = 7;
            break;
          }
          _Object$entries$_i = _slicedToArray(_Object$entries[_i6], 2), id = _Object$entries$_i[0], o = _Object$entries$_i[1];
          _context21.n = 6;
          return db.doc("years/".concat(ny, "/rooms/").concat(id)).set({
            need: o.need || {},
            dec: o.dec || {},
            note: o.note || '',
            ready: false,
            photos: [],
            at: new Date().toISOString(),
            by: me
          });
        case 6:
          _i6++;
          _context21.n = 5;
          break;
        case 7:
          from = Y;
          Y = ny;
          try {
            localStorage.setItem('qtc-year', Y);
          } catch (e) {}
          _context21.n = 8;
          return addLog('', "Year ".concat(ny, " started"), from, ny);
        case 8:
          scans = {};
          ov = {};
          tst = {};
          logs = [];
          if (!years.includes(ny)) years.push(ny);
          drawYears();
          render();
          subscribe();
          $('logmsg').textContent = '';
          _context21.n = 10;
          break;
        case 9:
          _context21.p = 9;
          _t22 = _context21.v;
          $('logmsg').textContent = 'Not started. You may only have view access.';
        case 10:
          return _context21.a(2);
      }
    }, _callee20, null, [[3, 9]]);
  }));
  try {
    var v = localStorage.getItem('qtc-view');
    if (v && $('v-' + v)) setView(v);
  } catch (e) {}
  drawYears();
  login().then(function () {
    return window.QTCDATA ? window.QTCDATA() : fetch('data.json').then(function (r) {
      return r.json();
    });
  }).then(function (d) {
    D = d;
    D.rooms.forEach(function (r) {
      return B[r.id] = r;
    });
    render();
    startDb();
  }).catch(function () {
    $('stats').textContent = 'Data failed to load. Reload.';
  });
  $('who').onclick = function () {
    try {
      localStorage.removeItem('qtc-pass');
    } catch (e) {}
    location.reload();
  };
}
