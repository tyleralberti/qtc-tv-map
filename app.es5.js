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
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Generic doc store over a backend {list(col), put(path,col,data), del(path), get(path)} with polling.
// Writes that fail for lack of signal wait in a queue on the phone and send when signal returns.
(function () {
  var QK = 'qtc-queue';
  var qget = function qget() {
    try {
      return JSON.parse(localStorage.getItem(QK) || '[]');
    } catch (e) {
      return [];
    }
  };
  var qset = function qset(a) {
    try {
      localStorage.setItem(QK, JSON.stringify(a));
      return true;
    } catch (e) {
      return false;
    }
  };
  var isNet = function isNet(e) {
    return !!(e && (e.net || e.name === 'TypeError'));
  };
  function dataBlob(u) {
    var p = u.split(',');
    var b = atob(p[1]);
    var a = new Uint8Array(b.length);
    for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
    return new Blob([a], {
      type: 'image/jpeg'
    });
  }
  function makeDb(BK, UP) {
    var subs = [];
    var busy = false,
      flushing = false;
    var qsubs = [];
    var up = function up() {
      return UP || window.QTCUP;
    };
    var colOf = function colOf(p) {
      return p.split('/').slice(0, -1).join('/');
    };
    var tell = function tell() {
      var n = qget().length;
      qsubs.forEach(function (f) {
        try {
          f(n);
        } catch (e) {}
      });
    };
    function enqueue(it) {
      var q = qget().filter(function (x) {
        return !(x.path === it.path && it.op !== 'photo' && x.op !== 'photo');
      });
      q.push(it);
      if (!qset(q)) throw new Error('Phone storage full');
      tell();
    }
    function flush() {
      return _flush.apply(this, arguments);
    }
    function _flush() {
      _flush = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
        var q0, _iterator, _step, it, cur, a, d, _t0, _t1;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.p = _context4.n) {
            case 0:
              if (!flushing) {
                _context4.n = 1;
                break;
              }
              return _context4.a(2);
            case 1:
              q0 = qget();
              if (q0.length) {
                _context4.n = 2;
                break;
              }
              return _context4.a(2);
            case 2:
              flushing = true;
              _context4.p = 3;
              _iterator = _createForOfIteratorHelper(q0);
              _context4.p = 4;
              _iterator.s();
            case 5:
              if ((_step = _iterator.n()).done) {
                _context4.n = 19;
                break;
              }
              it = _step.value;
              _context4.p = 6;
              if (!(it.op === 'put')) {
                _context4.n = 10;
                break;
              }
              if (!(BK.get && /\/tvs$/.test(it.col))) {
                _context4.n = 8;
                break;
              }
              _context4.n = 7;
              return BK.get(it.path);
            case 7:
              cur = _context4.v;
              if (!(cur && cur.by === 'Sheet' && String(cur.at || '') > String((it.data || {}).at || ''))) {
                _context4.n = 8;
                break;
              }
              drop(it);
              return _context4.a(3, 18);
            case 8:
              _context4.n = 9;
              return BK.put(it.path, it.col, it.data);
            case 9:
              _context4.n = 15;
              break;
            case 10:
              if (!(it.op === 'del')) {
                _context4.n = 12;
                break;
              }
              _context4.n = 11;
              return BK.del(it.path);
            case 11:
              _context4.n = 15;
              break;
            case 12:
              if (!(it.op === 'photo')) {
                _context4.n = 15;
                break;
              }
              if (up()) {
                _context4.n = 13;
                break;
              }
              throw new Error('no upload');
            case 13:
              _context4.n = 14;
              return up().upload(dataBlob(it.dataUrl));
            case 14:
              a = _context4.v;
              d = Object.assign({}, it.data, {
                url: a.url,
                sid: a.id
              });
              _context4.n = 15;
              return BK.put(it.path, it.col, d);
            case 15:
              drop(it);
              _context4.n = 18;
              break;
            case 16:
              _context4.p = 16;
              _t0 = _context4.v;
              if (!isNet(_t0)) {
                _context4.n = 17;
                break;
              }
              return _context4.a(3, 19);
            case 17:
              drop(it);
            case 18:
              _context4.n = 5;
              break;
            case 19:
              _context4.n = 21;
              break;
            case 20:
              _context4.p = 20;
              _t1 = _context4.v;
              _iterator.e(_t1);
            case 21:
              _context4.p = 21;
              _iterator.f();
              return _context4.f(21);
            case 22:
              _context4.p = 22;
              flushing = false;
              tell();
              return _context4.f(22);
            case 23:
              return _context4.a(2);
          }
        }, _callee4, null, [[6, 16], [4, 20, 21, 22], [3,, 22, 23]]);
      }));
      return _flush.apply(this, arguments);
    }
    function drop(it) {
      qset(qget().filter(function (x) {
        return x.qid !== it.qid;
      }));
    }
    function overlay(rows, c) {
      var q = qget().filter(function (x) {
        return x.col === c;
      });
      if (!q.length) return rows;
      var m = {};
      rows.forEach(function (r) {
        return m[r.id] = r;
      });
      q.forEach(function (x) {
        var id = x.path.split('/').pop();
        if (x.op === 'del') delete m[id];else m[id] = {
          id: id,
          data: x.op === 'photo' ? Object.assign({}, x.data, {
            url: x.dataUrl,
            pending: true
          }) : x.data
        };
      });
      return Object.keys(m).map(function (k) {
        return m[k];
      });
    }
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
      _poll = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(only) {
        var cols, _iterator2, _step2, _loop, _t12, _t13;
        return _regenerator().w(function (_context6) {
          while (1) switch (_context6.p = _context6.n) {
            case 0:
              if (!busy) {
                _context6.n = 1;
                break;
              }
              return _context6.a(2);
            case 1:
              busy = true;
              _context6.p = 2;
              _context6.n = 3;
              return flush();
            case 3:
              _context6.n = 5;
              break;
            case 4:
              _context6.p = 4;
              _t12 = _context6.v;
            case 5:
              cols = _toConsumableArray(new Set(subs.filter(function (s) {
                return !only || s.col === only;
              }).map(function (s) {
                return s.col;
              })));
              _iterator2 = _createForOfIteratorHelper(cols);
              _context6.p = 6;
              _loop = /*#__PURE__*/_regenerator().m(function _loop() {
                var c, rows, sig, _t10, _t11;
                return _regenerator().w(function (_context5) {
                  while (1) switch (_context5.p = _context5.n) {
                    case 0:
                      c = _step2.value;
                      _context5.p = 1;
                      _t10 = overlay;
                      _context5.n = 2;
                      return BK.list(c);
                    case 2:
                      rows = _t10(_context5.v, c);
                      sig = JSON.stringify(rows.slice().sort(function (x, y) {
                        return x.id < y.id ? -1 : x.id > y.id ? 1 : 0;
                      }));
                      subs.filter(function (s) {
                        return s.col === c && s.sig !== sig;
                      }).forEach(function (s) {
                        s.sig = sig;
                        try {
                          s.cb(snapOf(rows, s.q));
                        } catch (e) {}
                      });
                      _context5.n = 4;
                      break;
                    case 3:
                      _context5.p = 3;
                      _t11 = _context5.v;
                      subs.filter(function (s) {
                        return s.col === c;
                      }).forEach(function (s) {
                        return s.err && s.err(_t11);
                      });
                    case 4:
                      return _context5.a(2);
                  }
                }, _loop, null, [[1, 3]]);
              });
              _iterator2.s();
            case 7:
              if ((_step2 = _iterator2.n()).done) {
                _context6.n = 9;
                break;
              }
              return _context6.d(_regeneratorValues(_loop()), 8);
            case 8:
              _context6.n = 7;
              break;
            case 9:
              _context6.n = 11;
              break;
            case 10:
              _context6.p = 10;
              _t13 = _context6.v;
              _iterator2.e(_t13);
            case 11:
              _context6.p = 11;
              _iterator2.f();
              return _context6.f(11);
            case 12:
              busy = false;
            case 13:
              return _context6.a(2);
          }
        }, _callee5, null, [[6, 10, 11, 12], [2, 4]]);
      }));
      return _poll.apply(this, arguments);
    }
    setInterval(function () {
      if (!document.hidden) poll();
    }, 4000);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) poll();
    });
    window.addEventListener('online', function () {
      return poll();
    });
    var qid = function qid() {
      return Date.now() + '-' + Math.random().toString(36).slice(2, 8);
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
    var again = function again(p) {
      return setTimeout(function () {
        busy = false;
        poll(colOf(p));
      }, 50);
    };
    function doc(path) {
      return {
        set: function () {
          var _set = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(data) {
            var _t;
            return _regenerator().w(function (_context) {
              while (1) switch (_context.p = _context.n) {
                case 0:
                  if (!qget().some(function (x) {
                    return x.path === path;
                  })) {
                    _context.n = 1;
                    break;
                  }
                  enqueue({
                    qid: qid(),
                    op: 'put',
                    path: path,
                    col: colOf(path),
                    data: data
                  });
                  again(path);
                  return _context.a(2, {
                    queued: true
                  });
                case 1:
                  _context.p = 1;
                  _context.n = 2;
                  return BK.put(path, colOf(path), data);
                case 2:
                  _context.n = 5;
                  break;
                case 3:
                  _context.p = 3;
                  _t = _context.v;
                  if (isNet(_t)) {
                    _context.n = 4;
                    break;
                  }
                  throw _t;
                case 4:
                  enqueue({
                    qid: qid(),
                    op: 'put',
                    path: path,
                    col: colOf(path),
                    data: data
                  });
                  return _context.a(2, {
                    queued: true
                  });
                case 5:
                  again(path);
                  return _context.a(2, {});
              }
            }, _callee, null, [[1, 3]]);
          }));
          function set(_x2) {
            return _set.apply(this, arguments);
          }
          return set;
        }(),
        delete: function () {
          var _delete2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
            var _t2;
            return _regenerator().w(function (_context2) {
              while (1) switch (_context2.p = _context2.n) {
                case 0:
                  _context2.p = 0;
                  _context2.n = 1;
                  return BK.del(path);
                case 1:
                  _context2.n = 4;
                  break;
                case 2:
                  _context2.p = 2;
                  _t2 = _context2.v;
                  if (isNet(_t2)) {
                    _context2.n = 3;
                    break;
                  }
                  throw _t2;
                case 3:
                  enqueue({
                    qid: qid(),
                    op: 'del',
                    path: path,
                    col: colOf(path)
                  });
                  return _context2.a(2, {
                    queued: true
                  });
                case 4:
                  again(path);
                  return _context2.a(2, {});
              }
            }, _callee2, null, [[0, 2]]);
          }));
          function _delete() {
            return _delete2.apply(this, arguments);
          }
          return _delete;
        }(),
        photo: function () {
          var _photo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(data, blob, dataUrl) {
            var a, d, _t3, _t4, _t5, _t6, _t7, _t8, _t9;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.p = _context3.n) {
                case 0:
                  _context3.p = 0;
                  _context3.n = 1;
                  return up().upload(blob);
                case 1:
                  a = _context3.v;
                  d = Object.assign({}, data, {
                    url: a.url,
                    sid: a.id
                  });
                  _context3.n = 2;
                  return BK.put(path, colOf(path), d);
                case 2:
                  again(path);
                  return _context3.a(2, d);
                case 3:
                  _context3.p = 3;
                  _t3 = _context3.v;
                  if (isNet(_t3)) {
                    _context3.n = 4;
                    break;
                  }
                  throw _t3;
                case 4:
                  _t4 = enqueue;
                  _t5 = qid();
                  _t6 = path;
                  _t7 = colOf(path);
                  _t8 = data;
                  _context3.n = 5;
                  return dataUrl();
                case 5:
                  _t9 = _context3.v;
                  _t4({
                    qid: _t5,
                    op: 'photo',
                    path: _t6,
                    col: _t7,
                    data: _t8,
                    dataUrl: _t9
                  });
                  return _context3.a(2, Object.assign({}, data, {
                    url: '',
                    queued: true
                  }));
              }
            }, _callee3, null, [[0, 3]]);
          }));
          function photo(_x3, _x4, _x5) {
            return _photo.apply(this, arguments);
          }
          return photo;
        }()
      };
    }
    return {
      collection: collection,
      doc: doc,
      pending: function pending() {
        return qget().length;
      },
      onQueue: function onQueue(f) {
        qsubs.push(f);
        f(qget().length);
      },
      flush: function flush() {
        busy = false;
        return poll();
      }
    };
  }
  window.QTCmakeDb = makeDb;
  // local test backend
  window.QTClocalBackend = function () {
    var K = 'qtc-local-docs';
    var _get = function get() {
      try {
        return JSON.parse(localStorage.getItem(K) || '{}');
      } catch (e) {
        return {};
      }
    };
    var off = function off() {
      if (window.QTCOFF) {
        var e = new TypeError('Failed to fetch');
        throw e;
      }
    };
    return {
      list: function () {
        var _list = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(c) {
          var all;
          return _regenerator().w(function (_context7) {
            while (1) switch (_context7.n) {
              case 0:
                off();
                all = _get();
                return _context7.a(2, Object.keys(all).filter(function (p) {
                  return all[p].col === c;
                }).map(function (p) {
                  return {
                    id: p.split('/').pop(),
                    data: all[p].data
                  };
                }));
            }
          }, _callee6);
        }));
        function list(_x6) {
          return _list.apply(this, arguments);
        }
        return list;
      }(),
      get: function () {
        var _get2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(p) {
          var a;
          return _regenerator().w(function (_context8) {
            while (1) switch (_context8.n) {
              case 0:
                off();
                a = _get()[p];
                return _context8.a(2, a ? a.data : null);
            }
          }, _callee7);
        }));
        function get(_x7) {
          return _get2.apply(this, arguments);
        }
        return get;
      }(),
      put: function () {
        var _put = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(p, c, d) {
          var all;
          return _regenerator().w(function (_context9) {
            while (1) switch (_context9.n) {
              case 0:
                off();
                all = _get();
                all[p] = {
                  col: c,
                  data: d
                };
                localStorage.setItem(K, JSON.stringify(all));
              case 1:
                return _context9.a(2);
            }
          }, _callee8);
        }));
        function put(_x8, _x9, _x0) {
          return _put.apply(this, arguments);
        }
        return put;
      }(),
      del: function () {
        var _del = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(p) {
          var all;
          return _regenerator().w(function (_context0) {
            while (1) switch (_context0.n) {
              case 0:
                off();
                all = _get();
                delete all[p];
                localStorage.setItem(K, JSON.stringify(all));
              case 1:
                return _context0.a(2);
            }
          }, _callee9);
        }));
        function del(_x1) {
          return _del.apply(this, arguments);
        }
        return del;
      }()
    };
  };
})();
// Supabase backend: all reads and writes go through passcode-checked SQL functions.
(function () {
  var netErr = function netErr(m) {
    var e = new Error(m);
    e.net = true;
    return e;
  };
  function tfetch(u, o, ms) {
    if (navigator.onLine === false) return Promise.reject(netErr('offline'));
    return new Promise(function (ok, no) {
      var t = setTimeout(function () {
        return no(netErr('timeout'));
      }, ms || 15000);
      fetch(u, o).then(function (r) {
        clearTimeout(t);
        ok(r);
      }, function (e) {
        clearTimeout(t);
        no(netErr(e && e.message || 'network'));
      });
    });
  }
  function rpc(fn, args) {
    var C = window.QTCCFG;
    return tfetch(C.url + '/rest/v1/rpc/' + fn, {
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
      get: function get(p) {
        return rpc('qtc_get', {
          p_pass: pass(),
          p_path: p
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
      return tfetch(C.url + '/storage/v1/object/' + C.bucket + '/' + name, {
        method: 'POST',
        headers: {
          'apikey': C.key,
          'Authorization': 'Bearer ' + C.key,
          'Content-Type': 'image/jpeg',
          'x-upsert': 'false'
        },
        body: blob
      }, 90000).then(function (r) {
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
    for (var i = out.length - 1; i >= 0; i--) {
      var m = mrg[out[i].id];
      if (m && m.into && m.into !== out[i].id) out.splice(i, 1);
    }
    D.rooms.forEach(function (b) {
      var r = R[b.id];
      if (!r) return;
      SZ.forEach(function (z) {
        var n = +r.need[z] || 0;
        var have = out.filter(function (t) {
          return t.room === r.id && String(t.size) === z && !t.flags.includes('notv');
        }).length;
        for (var _i = have; _i < n; _i++) out.push({
          id: "slot-".concat(r.id, "-").concat(z, "-").concat(_i + 1),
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
      var r = R[t.room];
      if (r && (r.perm || (r.pz || []).includes(String(t.size))) && !t.flags.includes('perm') && !t.flags.includes('notv')) t.flags.push('perm');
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
      t.acc = Object.assign({}, accs[t.id] || {});
      t.ahd = !!t.acc.hdmi;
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
    var bys = {};
    out.forEach(function (t) {
      t.flags = t.flags.filter(function (f) {
        return f !== 'dup';
      });
      var k = nser(t.ser || t.serial);
      if (k) (bys[k] = bys[k] || []).push(t);
    });
    Object.values(bys).forEach(function (a) {
      if (a.length > 1) a.forEach(function (t) {
        return t.flags.push('dup');
      });
    });
    return out;
  };
  var roomStat = function roomStat(r) {
    var tv = T.filter(function (t) {
        return t.room === r.id;
      }),
      dc = [];
    var real = tv.filter(function (t) {
      return !t.flags.includes('notv');
    });
    var pool = r.id === 'unassigned' || r.id === 'spare';
    var need = pool ? sum(r.need) : Math.max(sum(r.need), real.length),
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
      }) || issuesOf(t).length;
    }) || noteLines(r).some(isIss);
    var st = r.perm || need + dn > 0 && real.length >= need && ok >= need && dok >= dn && real.length > 0 && real.every(tvDone) ? 'g' : !need && !tv.length && !dn ? 'none' : dl + ddl > 0 ? 'o' : 'r';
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
      cmLines(t).filter(function (x) {
        return !isIss(x);
      }).forEach(function (x) {
        return tv.push({
          text: x,
          tvl: "".concat(tvName(t), " ").concat(t.size ? t.size + '"' : '').replace(/\s+/g, ' ').trim()
        });
      });
    });
    var rm = R[id];
    var nl = rm ? noteLines(rm).filter(function (x) {
      return appLine(x) && !isIss(x);
    }).map(function (x) {
      return {
        text: x,
        tvl: ''
      };
    }) : [];
    return Object.keys(cms).map(function (k) {
      return Object.assign({
        id: k
      }, cms[k]);
    }).filter(function (c) {
      return c.room === id && !c.done && !c.tv;
    }).concat(nl, tv);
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
    var nDup = D.rooms.filter(function (r) {
        return hasDup(R[r.id]);
      }).length,
      nIss = rs.filter(function (s) {
        return s.iss;
      }).length;
    if (SF === 'dup' && !nDup || SF === 'iss' && !nIss) SF = '';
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
    var ddlT = rs.reduce(function (a, s) {
        return a + Math.min(s.ddl, s.dn);
      }, 0),
      tot = need + dn,
      pc = function pc(x) {
        return tot ? Math.min(100, Math.round(100 * x / tot)) : 0;
      },
      pd = pc(dl + ddlT),
      pi = pc(inn + dok);
    $('prog').innerHTML = "<div class=\"pb\"><span>Delivered <b>".concat(pd, "%</b></span><i><u style=\"width:").concat(pd, "%\"></u></i></div><div class=\"pb\"><span>Installed <b>").concat(pi, "%</b></span><i><u style=\"width:").concat(pi, "%\"></u></i></div>");
    var sb = function sb(k, h) {
      return "<button type=\"button\" class=\"sf".concat(SF === k ? ' on' : '', "\" data-sf=\"").concat(k, "\" aria-pressed=\"").concat(SF === k, "\">").concat(h, "</button>");
    };
    $('stats').innerHTML = sb('del', "<b>".concat(dl, "/").concat(need, "</b> TVs delivered")) + sb('inst', "<b>".concat(inn, "/").concat(need, "</b> TVs installed")) + sb('dec', "<b>".concat(dok, "/").concat(dn, "</b> decoders installed")) + sb('g', "<b>".concat(c('g'), "</b> complete")) + sb('o', "<b>".concat(c('o'), "</b> part")) + sb('r', "<b>".concat(c('r'), "</b> empty")) + (nDup ? sb('dup', "<b>".concat(nDup, "</b> duplicates")) : '') + (nIss ? sb('iss', "<b>".concat(nIss, "</b> issues")) : '') + (SF ? '<button type="button" class="sf clr" data-sf="">Clear filter</button>' : '') + (qn ? "<span class=\"qn\">".concat(qn, " waiting for signal</span>") : '') + (dbOk || qn ? '' : '<span class="small" style="color:#fff;opacity:.8">' + (navigator.onLine === false ? 'No signal. Changes wait on this phone' : 'Saving off') + '</span>');
    drawMap('m-l1', HL1);
    drawMap('m-site', HSITE);
    mapFind(false);
    drawRooms();
    drawIssues();
    drawLeft();
    drawStock();
    drawLog();
    syncReady();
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
    m.classList.toggle('f', !!SF);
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
      } else if (h.door && R[h.r]) {
        var dt = T.filter(function (t) {
          return t.room === h.r && new RegExp('door\\s*' + h.door + '\\b', 'i').test(t.spot || '');
        });
        var ok = dt.filter(function (t) {
          return t.inst;
        }).length;
        b.classList.add('door', !dt.length ? 'none' : ok >= dt.length ? 'g' : dt.some(function (t) {
          return t.del;
        }) ? 'o' : 'r');
        lab = 'D' + h.door;
        b.onclick = function () {
          return openRoom(h.r);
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
      if (SF && (h.a ? D.rooms.some(function (r) {
        return r.area === h.a && sfOk(R[r.id]);
      }) : h.r && sfOk(R[h.r]))) b.classList.add('fhit');
      b.dataset.r = h.r || '';
      b.dataset.a = h.a || '';
      b.innerHTML = "<span>".concat(esc(lab), "</span>") + (cm ? '<i class="bell" aria-label="Open comment"></i>' : '');
      b.setAttribute('aria-label', h.n + (h.r && R[h.r] ? ', ' + ST[roomStat(R[h.r]).st] : ''));
      b.title = h.n;
      m.appendChild(b);
    });
  };
  var mRooms = function mRooms(q) {
    if (q.length < 2) return [];
    var ids = D.rooms.filter(function (r) {
      return norm(r.name).includes(q);
    }).map(function (r) {
      return r.id;
    });
    if (q.length >= 3) T.forEach(function (t) {
      if (t.room && !ids.includes(t.room) && (norm(t.ser).includes(q) || norm(t.serial).includes(q))) ids.push(t.room);
    });
    return ids;
  };
  var hsHit = function hsHit(b, ids, q) {
    if (b.dataset.r) return ids.includes(b.dataset.r);
    if (b.dataset.a) return ids.some(function (i) {
      return R[i] && R[i].area === b.dataset.a;
    });
    return norm(b.title).includes(q);
  };
  var mapWhere = function mapWhere(id) {
    if (HL1.some(function (h) {
      return h.r === id;
    })) return 'l1';
    var r = R[id];
    if (HSITE.some(function (h) {
      return h.r === id || r && h.a && h.a === r.area;
    })) return 'site';
    return '';
  };
  var mapCenter = function mapCenter(m, b) {
    var mp = $('m-' + m),
      w = mp.parentElement;
    if (zoom[m] < 2) {
      zoom[m] = 2;
      mp.style.width = '200%';
    }
    setTimeout(function () {
      w.scrollLeft = Math.max(0, b.offsetLeft + b.offsetWidth / 2 - w.clientWidth / 2);
      var y = b.getBoundingClientRect().top + (window.pageYOffset || 0) - (window.innerHeight || 600) / 2;
      window.scrollTo(0, Math.max(0, y));
    }, 60);
  };
  var mapFind = function mapFind(center, only) {
    var q = norm($('q').value),
      ids = mRooms(q),
      on = q.length >= 2;
    ['l1', 'site'].forEach(function (m) {
      var mp = $('m-' + m);
      mp.classList.toggle('q', on);
      mp.querySelectorAll('.hs').forEach(function (b) {
        return b.classList.toggle('hit', on && hsHit(b, only ? [only] : ids, only ? '#' : q));
      });
    });
    var box = $('mhits');
    if (!box) return;
    var k = view === 'l1' || view === 'site' ? view : '';
    if (!on || !k) {
      box.innerHTML = '';
      return;
    }
    var nm = {
      l1: 'Level 1',
      site: 'Site'
    };
    var off = ids.filter(function (id) {
      return mapWhere(id) !== k;
    });
    box.innerHTML = !ids.length ? '<p class="small">No room matches</p>' : off.slice(0, 6).map(function (id) {
      var w = mapWhere(id);
      return "<button class=\"row\" data-mgo=\"".concat(esc(w + '|' + id), "\"><span class=\"nm\">").concat(esc(R[id] ? R[id].name : id), "</span><span class=\"pill").concat(w === k ? ' ok' : '', "\">").concat(w ? nm[w] : 'Not on map', "</span></button>");
    }).join('') + (off.length > 6 ? "<p class=\"small\">".concat(off.length - 6, " more in Rooms</p>") : '');
  };
  var needOf = function needOf(r) {
    var pool = r.id === 'unassigned' || r.id === 'spare';
    var o = {};
    SZ.forEach(function (z) {
      var n = Math.max(+r.need[z] || 0, pool ? 0 : T.filter(function (t) {
        return t.room === r.id && +t.size === +z && !t.flags.includes('notv');
      }).length);
      if (n) o[z] = n;
    });
    return o;
  };
  var needTxt = function needTxt(r) {
    var n = needOf(r);
    return SZ.filter(function (s) {
      return n[s];
    }).map(function (s) {
      return "".concat(s, "\" x").concat(n[s]);
    }).join(' · ');
  };
  var rowHtml = function rowHtml(b) {
    var r = R[b.id] || b;
    var s = roomStat(r);
    var ok = Math.min(s.ok, s.need);
    var p = r.perm ? '<span class="pill ok">Fixed</span>' : s.st === 'g' ? '' : s.need ? "<span class=\"mtr ".concat(s.st, "\" aria-label=\"").concat(ok, " of ").concat(s.need, " installed\"><span class=\"bar\"><i style=\"width:").concat(Math.round(ok / s.need * 100), "%\"></i></span><b>").concat(ok, "/").concat(s.need, "</b></span>") : "<span class=\"pill\">".concat(s.tv.length, "</span>");
    return "<button class=\"row".concat(!s.need && !s.tv.length && !r.perm ? ' mute' : '', "\" data-r=\"").concat(esc(r.id), "\"><span class=\"dot ").concat(s.st, "\" title=\"").concat(ST[s.st], "\"></span><span class=\"nm\">").concat(esc(r.name)).concat(s.iss ? ' <span class="ib" aria-label="Has issues" title="Has issues">!</span>' : '').concat(s.cm ? " <i class=\"cmd\" aria-label=\"".concat(s.cm, " open comment").concat(s.cm > 1 ? 's' : '', "\"></i>") : '').concat(needTxt(r) ? "<span class=\"sub\">".concat(esc(needTxt(r)), "</span>") : '', "</span>").concat(s.need || s.tv.length || r.perm ? p : '').concat(s.st === 'g' && !r.perm ? '<span class="tvok" title="Complete" aria-label="Complete">&#10003;</span>' : '', "</button>");
  };
  var tvSum = function tvSum(t, room) {
    if (tvIsOpen(t, room)) return tvHtml(t, true);
    var d = tvDone(t);
    var tw = t.flags.includes('twin') || t.flags.includes('dup');
    return "<div class=\"tvc\"><button class=\"row tvsum\" data-tvopen=\"".concat(esc(t.id), "\" aria-expanded=\"false\"><span class=\"arr\">\u25B8</span><span class=\"pill\">").concat(t.size ? t.size + '"' : '?', "</span>").concat(tvName(t) ? "<span class=\"pill\">".concat(esc(tvName(t)), "</span>") : '', "<span class=\"nm ser\">").concat(esc(t.ser || t.serial || 'No serial'), "</span>").concat(tw ? "<span class=\"pill bad\" data-dup=\"".concat(esc(t.id), "\" role=\"button\" aria-label=\"Show the other TV with this serial\">Duplicate \u203A</span>") : '').concat(prog(t), "</button></div>");
  };
  var listed = function listed() {
    return T.filter(function (t) {
      return !t.slot && !t.flags.includes('notv') && !t.flags.includes('scan');
    });
  };
  var foundBtn = function foundBtn(t) {
    var f = isFound(t.id);
    return "<button class=\"btn sm".concat(f ? ' on' : '', "\" data-found=\"").concat(esc(t.id), "\">").concat(f ? 'Found ✓' : 'Found', "</button>");
  };
  var tvRes = function tvRes(t) {
    var r = R[t.room];
    return "<div class=\"row\"><span class=\"pill\">".concat(t.size ? t.size + '"' : '?', "</span><button class=\"nm lk\" data-r=\"").concat(esc(t.room), "\"><span class=\"ser\">").concat(esc(t.ser || t.serial || 'No serial'), "</span><span class=\"sub\">").concat(esc(r ? r.name : 'No room')).concat(tvName(t) ? ' · ' + tvName(t) : '').concat(t.dec ? ' · Decoder ' + esc(t.dec) : '', "</span></button>").concat(foundBtn(t), "</div>");
  };
  var stockData = function stockData() {
    var L = listed();
    var rows = SZ.map(function (z) {
      var need = Object.values(R).reduce(function (a, r) {
        return a + (+(r.need || {})[z] || 0);
      }, 0);
      var ls = L.filter(function (t) {
        return String(t.size) === z;
      });
      var f = ls.filter(function (t) {
        return isFound(t.id);
      }).length;
      return {
        z: z,
        need: need,
        l: ls.length,
        f: f,
        short: Math.max(0, need - ls.length)
      };
    }).filter(function (x) {
      return x.need || x.l;
    });
    var miss = L.filter(function (t) {
      return !isFound(t.id);
    }).sort(function (a, b) {
      return (+b.size || 0) - (+a.size || 0) || String((R[a.room] || {}).name || '').localeCompare(String((R[b.room] || {}).name || ''));
    });
    return {
      rows: rows,
      miss: miss
    };
  };
  var drawStock = function drawStock() {
    var el = $('stocklist');
    if (!el) return;
    var L = listed();
    var rows = SZ.map(function (z) {
      var need = Object.values(R).reduce(function (a, r) {
        return a + (+(r.need || {})[z] || 0);
      }, 0);
      var ls = L.filter(function (t) {
        return String(t.size) === z;
      });
      var f = ls.filter(function (t) {
        return isFound(t.id);
      }).length;
      return {
        z: z,
        need: need,
        l: ls.length,
        f: f,
        short: Math.max(0, need - ls.length)
      };
    }).filter(function (x) {
      return x.need || x.l;
    });
    var tot = rows.reduce(function (a, x) {
        return a + x.f;
      }, 0),
      all = rows.reduce(function (a, x) {
        return a + x.l;
      }, 0);
    $('stockinfo').textContent = "".concat(tot, "/").concat(all, " found");
    var miss = L.filter(function (t) {
      return !isFound(t.id);
    }).sort(function (a, b) {
      return (+b.size || 0) - (+a.size || 0) || String((R[a.room] || {}).name || '').localeCompare(String((R[b.room] || {}).name || ''));
    });
    el.innerHTML = "<div class=\"list\"><table class=\"stk\"><tr><th>Size</th><th>Needed</th><th>Listed</th><th>Found</th></tr>".concat(rows.map(function (x) {
      return "<tr><td>".concat(x.z, "\"</td><td>").concat(x.need, "</td><td class=\"").concat(x.short ? 'bad' : '', "\">").concat(x.l).concat(x.short ? ' (short ' + x.short + ')' : '', "</td><td class=\"").concat(x.f >= x.l ? 'ok' : '', "\">").concat(x.f, "</td></tr>");
    }).join(''), "</table></div>\n <p class=\"small\">Search a serial in Rooms, last 4 or 6 digits is enough, then tap Found.</p>\n <h2>Missing ").concat(miss.length, "</h2><div class=\"list\">").concat(miss.map(function (t) {
      return "<button class=\"row\" data-r=\"".concat(esc(t.room), "\"><span class=\"pill\">").concat(t.size || '?', "\"</span><span class=\"nm\"><span class=\"ser\">").concat(esc(t.ser || t.serial || 'No serial'), "</span><span class=\"sub\">").concat(esc((R[t.room] || {}).name || 'No room')).concat(tvName(t) ? ' · ' + tvName(t) : '', "</span></span></button>");
    }).join('') || '<p class="small" style="padding:10px 12px">All found</p>', "</div>");
  };
  var setFound = /*#__PURE__*/function () {
    var _setFound = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(id) {
      var t, prev, f, doc, rs, _t14;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.p = _context1.n) {
          case 0:
            t = T.find(function (x) {
              return x.id === id;
            });
            if (t) {
              _context1.n = 1;
              break;
            }
            return _context1.a(2);
          case 1:
            prev = stk[id];
            f = !isFound(id);
            doc = {
              found: f,
              size: String(t.size || ''),
              serial: t.ser || t.serial || '',
              room: t.room,
              at: new Date().toISOString(),
              by: me
            };
            stk[id] = doc;
            mark('stock', id, doc);
            render();
            _context1.p = 2;
            _context1.n = 3;
            return db.doc(P('stock') + '/' + id).set(doc);
          case 3:
            rs = _context1.v;
            if (rs && rs.queued) flash(QM);
            _context1.n = 4;
            return addLog(t.room, "".concat(t.size ? t.size + '" ' : '').concat(doc.serial || 'TV', " stocktake"), f ? 'Not found' : 'Found', f ? 'Found' : 'Not found');
          case 4:
            _context1.n = 6;
            break;
          case 5:
            _context1.p = 5;
            _t14 = _context1.v;
            if (prev) stk[id] = prev;else delete stk[id];
            render();
            flash('Not saved. Check signal.', 1);
          case 6:
            return _context1.a(2);
        }
      }, _callee0, null, [[2, 5]]);
    }));
    function setFound(_x10) {
      return _setFound.apply(this, arguments);
    }
    return setFound;
  }();
  var drawRooms = function drawRooms() {
    var q = norm($('q').value);
    var areas = _toConsumableArray(new Set(D.rooms.map(function (r) {
      return r.area;
    })));
    var tq = q.length >= 3 ? listed().filter(function (t) {
      return [t.serial, t.box, t.ser, t.decoder, t.dec].some(function (x) {
        return norm(x).includes(q);
      });
    }) : [];
    var tvh = tq.length ? "<h2>TVs ".concat(tq.length, "</h2><div class=\"list\">").concat(tq.slice(0, 40).map(tvRes).join(''), "</div>") : '';
    $('roomlist').innerHTML = areas.map(function (a) {
      var rs = D.rooms.filter(function (r) {
        return r.area === a && sfOk(R[r.id]) && (!q || norm(r.name).includes(q) || T.some(function (t) {
          return t.room === r.id && (norm(t.serial).includes(q) || norm(t.box).includes(q) || norm(t.decoder).includes(q) || norm(t.ser).includes(q) || norm(t.dec).includes(q));
        }));
      });
      return rs.length ? "<h2>".concat(esc(a), "</h2><div class=\"list\">").concat(rs.map(rowHtml).join(''), "</div>") : '';
    }).join('');
    $('roomlist').innerHTML = tvh + $('roomlist').innerHTML || '<p class="small">No match</p>';
  };
  var drawIssues = function drawIssues() {
    var groups = [['dup', 'Same serial on two rows'], ['notv', 'Box but no TV'], ['box', 'TV and box serials differ'], ['twin', 'Duplicate on one spot'], ['unassigned', 'No room yet'], ['guess', 'Room match is a guess']];
    var oc = D.rooms.filter(function (r) {
      return openCm(r.id).length;
    });
    var it = T.filter(function (t) {
      return issuesOf(t).length;
    });
    var ri = Object.values(R).filter(function (r) {
      return noteLines(r).some(isIss);
    });
    $('issuelist').innerHTML = (ri.length ? "<h2>Open room issues ".concat(ri.reduce(function (a, r) {
      return a + noteLines(r).filter(isIss).length;
    }, 0), "</h2><div class=\"list\">").concat(ri.map(function (r) {
      var q = noteLines(r).filter(isIss);
      return "<button class=\"row\" data-r=\"".concat(esc(r.id), "\"><span class=\"itag\">Issue</span><span class=\"nm\">").concat(esc(r.name), "<span class=\"sub\">").concat(esc(issTx(q[0]).slice(0, 80)), "</span></span><span class=\"pill\">").concat(q.length, "</span></button>");
    }).join(''), "</div>") : '') + (it.length ? "<h2>Open TV issues ".concat(it.reduce(function (a, t) {
      return a + issuesOf(t).length;
    }, 0), "</h2><div class=\"list\">").concat(it.map(function (t) {
      return "<button class=\"row\" data-r=\"".concat(esc(t.room), "\"><span class=\"itag\">Issue</span><span class=\"nm\">").concat(esc((R[t.room] || {}).name || t.room), "<span class=\"sub\">").concat(esc(tvName(t) + ' ' + (t.size ? t.size + '"' : '') + ': ' + issTx(issuesOf(t)[0]).slice(0, 80)), "</span></span><span class=\"pill\">").concat(issuesOf(t).length, "</span></button>");
    }).join(''), "</div>") : '') + (oc.length ? "<h2>Open comments ".concat(oc.length, "</h2><div class=\"list\">").concat(oc.map(function (r) {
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
  var tvHtml = function tvHtml(t, arrow) {
    var fl = t.flags.filter(function (f) {
      return !(f === 'twin' && t.flags.includes('dup'));
    }).map(function (f) {
      return !FL[f] ? '' : f === 'dup' || f === 'twin' ? "<button class=\"flag bad\" data-dup=\"".concat(esc(t.id), "\">").concat(FL[f][0], " \u203A</button>") : "<span class=\"flag ".concat(FL[f][1], "\">").concat(FL[f][0], "</span>");
    }).join(' ');
    return "<div class=\"tv\"><div class=\"top\">".concat(arrow ? "<button class=\"arr ab\" data-tvopen=\"".concat(esc(t.id), "\" aria-expanded=\"true\" aria-label=\"Close this TV\">\u25BE</button>") : '', "<span class=\"sz\">").concat(t.size ? t.size + '"' : '?', "</span>").concat(tvName(t) ? "<span class=\"pill\">".concat(esc(tvName(t)), "</span>") : '').concat(t.spot && !doorOf(t) && !/^\d+$/.test(t.spot) ? "<span class=\"pill\">".concat(esc(t.spot), "</span>") : '').concat(fl).concat(prog(t), "</div>").concat(dupOpen === t.id ? dupHtml(t) : '', "\n <section class=\"sec\"><h4>TV</h4><div class=\"sb\">\n <input class=\"in sin\" data-ser=\"").concat(esc(t.id), "\" value=\"").concat(esc(t.ser), "\" placeholder=\"Serial\" aria-label=\"TV serial\" autocomplete=\"off\" autocapitalize=\"characters\" spellcheck=\"false\">\n <div class=\"cks\">").concat(CK(t, 'del', 'Delivered', 'TV Delivered')).concat(CK(t, 'inst', 'Installed', 'TV Installed'), "</div>\n ").concat(labLine(t)).concat(slots(t, ['inst', 'label'], true), "\n ").concat(t.box && t.box !== t.serial ? "<div class=\"kv\">Box ".concat(esc(t.box), "</div>") : '').concat(t.from && t.from !== t.room ? "<div class=\"kv\">Sheet: ".concat(esc((R[t.from] || {}).name || t.from), "</div>") : '', "\n </div></section>\n <section class=\"sec\"><h4>Decoder</h4><div class=\"sb\">\n <input class=\"in sin\" data-dec=\"").concat(esc(t.id), "\" value=\"").concat(esc(t.dec), "\" placeholder=\"S/N\" aria-label=\"Decoder serial\" autocomplete=\"off\" autocapitalize=\"characters\" spellcheck=\"false\">\n <div class=\"cks\">").concat(CK(t, 'ddel', 'Delivered', 'Decoder Delivered')).concat(CK(t, 'dinst', 'Installed', 'Decoder Installed'), "</div>\n ").concat(slots(t, ['dec'], false), "\n </div></section>\n ").concat(accHtml(t), "\n <section class=\"sec\"><h4>Comments</h4><div class=\"sb\">").concat(tvCm(t), "</div></section></div>");
  };
  var accHtml = function accHtml(t) {
    var a = t.acc || {};
    var mt = function mt(k, n) {
      return "<button type=\"button\" class=\"".concat(a[k] ? 'on' : '', "\" data-mt=\"").concat(k, "\" data-mk=\"").concat(esc(t.id), "\" aria-pressed=\"").concat(a[k] ? 'true' : 'false', "\">").concat(n, "</button>");
    };
    return "<section class=\"sec\"><h4>Accessories</h4><div class=\"sb\"><div class=\"seg mnt\" role=\"group\" aria-label=\"Mount\">".concat(mt('bracket', 'Bracket')).concat(mt('feet', 'Feet'), "</div><div class=\"cks\">").concat(CK({
      id: t.id,
      flags: t.flags,
      aremote: !!a.remote
    }, 'aremote', 'Remote')).concat(CK({
      id: t.id,
      flags: t.flags,
      ahdmi: !!a.hdmi
    }, 'ahdmi', 'HDMI'), "</div></div></section>");
  };
  var tvToggle = function tvToggle(k) {
    var t = T.find(function (x) {
      return x.id === k;
    });
    tvc[k] = t && tvIsOpen(t, cur) ? 0 : 1;
    try {
      localStorage.setItem('qtc-tvc', JSON.stringify(tvc));
    } catch (e) {}
  };
  var mrgScore = function mrgScore(t) {
    return (t.flags.includes('notv') ? -10 : 0) + ['del', 'inst', 'ddel', 'dinst', 'hdmi', 'hdel'].filter(function (f) {
      return t[f];
    }).length + (t.dec ? 1 : 0) + photosOf(t.room).filter(function (p) {
      return p.tv === t.id;
    }).length;
  };
  var mrgPlan = function mrgPlan() {
    var a = T.find(function (t) {
        return t.id === mrgAsk.a;
      }),
      b = T.find(function (t) {
        return t.id === mrgAsk.b;
      });
    if (!a || !b) return null;
    var k = a,
      g = b;
    if (mrgAsk.keep ? mrgAsk.keep === b.id : mrgScore(b) > mrgScore(a)) {
      k = b;
      g = a;
    }
    var ka = k.acc || {},
      ga = g.acc || {};
    var decs = [k.dec, g.dec].map(function (x) {
      return String(x || '').trim();
    }).filter(function (x, i, l) {
      return x && l.indexOf(x) === i;
    });
    var km = ka.feet ? 'feet' : ka.bracket ? 'bracket' : '',
      gm = ga.feet ? 'feet' : ga.bracket ? 'bracket' : '';
    var mounts = [km, gm].filter(function (x, i, l) {
      return x && l.indexOf(x) === i;
    });
    return {
      k: k,
      g: g,
      decs: decs,
      mounts: mounts,
      dec: decs.length > 1 ? mrgAsk.dec || '' : decs[0] || '',
      mount: mounts.length > 1 ? mrgAsk.mount || '' : mounts[0] || ''
    };
  };
  var mrgHtml = function mrgHtml() {
    var p = mrgPlan();
    if (!p) {
      mrgAsk = null;
      return '';
    }
    var opt = function opt(f, v, lb) {
      return "<button type=\"button\" class=\"".concat((f === 'dec' ? p.dec : p.mount) === v ? 'on' : '', "\" data-mrgopt=\"").concat(f, "|").concat(esc(v), "\">").concat(esc(lb), "</button>");
    };
    var ready = (p.decs.length < 2 || p.dec) && (p.mounts.length < 2 || p.mount);
    return "<div class=\"dupw mrgw\"><div class=\"th3\">Merge into one TV</div><div class=\"dupr\"><span>Keep <b>".concat(esc(tvLbl(p.k)), "</b>, remove ").concat(esc(tvLbl(p.g)), "</span><button class=\"btn sm\" data-mrgswap=\"1\">Swap</button></div>") + (p.decs.length > 1 ? "<div class=\"small\">Decoder</div><div class=\"seg mseg\">".concat(p.decs.map(function (d) {
      return opt('dec', d, d);
    }).join(''), "</div>") : '') + (p.mounts.length > 1 ? "<div class=\"small\">Mount</div><div class=\"seg mseg\">".concat(p.mounts.map(function (m) {
      return opt('mount', m, m === 'feet' ? 'Feet' : 'Bracket');
    }).join(''), "</div>") : '') + "<div class=\"small\">Ticks, photos and comments all move to ".concat(esc(tvLbl(p.k)), ". ").concat(esc(tvLbl(p.g)), " stays in the Sheet, marked Merged.</div><div class=\"dupb\"><button class=\"btn sm\" data-mrgno=\"1\">Cancel</button><button class=\"btn sm pri\" data-mrggo=\"1\"").concat(ready ? '' : ' disabled', ">Merge</button></div></div>");
  };
  var doMerge = /*#__PURE__*/function () {
    var _doMerge = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
      var p, k, g, at, F, st, cl, cm, kd, gd, ka, ga, ad, md, prevT, prevA, prevM, _i2, _Object$keys, pk, ph, nd, _i3, _Object$keys2, ck, c, _nd, _t15;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.p = _context10.n) {
          case 0:
            p = mrgPlan();
            if (!(!p || !db)) {
              _context10.n = 1;
              break;
            }
            return _context10.a(2);
          case 1:
            k = p.k, g = p.g;
            at = new Date().toISOString();
            F = ['del', 'inst', 'ddel', 'dinst', 'hdmi', 'hdel'];
            st = {};
            F.forEach(function (f) {
              return st[f] = !!(k[f] || g[f]);
            });
            cl = function cl(x) {
              return String(x || '').trim();
            };
            cm = [cl(k.cmt), cl(g.cmt)].filter(function (x, i, l) {
              return x && !/^no tv$/i.test(x) && l.indexOf(x) === i;
            }).join(' / ');
            kd = Object.assign(st, {
              dec: p.dec,
              ser: k.ser || k.serial || '',
              cmt: cm,
              room: k.room,
              size: String(k.size || ''),
              serial: k.ser || k.serial || '',
              at: at,
              by: me
            });
            gd = {
              del: false,
              inst: false,
              ddel: false,
              dinst: false,
              hdmi: false,
              hdel: false,
              dec: '',
              ser: g.ser || g.serial || '',
              cmt: k.row ? "Merged into row ".concat(k.row) : "Merged into ".concat(tvLbl(k)),
              room: g.room,
              size: String(g.size || ''),
              serial: g.ser || g.serial || '',
              at: at,
              by: me
            };
            ka = k.acc || {}, ga = g.acc || {};
            ad = {
              remote: !!(ka.remote || ga.remote),
              hdmi: !!(ka.hdmi || ga.hdmi),
              feet: p.mount === 'feet',
              bracket: p.mount === 'bracket',
              room: k.room,
              at: at,
              by: me
            };
            md = {
              into: k.id,
              room: k.room,
              serial: kd.serial,
              from: {
                del: g.del,
                inst: g.inst,
                ddel: g.ddel,
                dinst: g.dinst,
                hdmi: g.hdmi,
                hdel: g.hdel,
                dec: g.dec || '',
                cmt: g.cmt || ''
              },
              at: at,
              by: me
            };
            prevT = {
              k: tst[k.id],
              g: tst[g.id]
            }, prevA = accs[k.id], prevM = mrg[g.id];
            tst[k.id] = kd;
            tst[g.id] = gd;
            accs[k.id] = ad;
            mrg[g.id] = md;
            mark('tvs', k.id, kd);
            mark('tvs', g.id, gd);
            mark('acc', k.id, ad);
            mark('merge', g.id, md);
            mrgAsk = null;
            dupOpen = null;
            render();
            openRoom(cur, true);
            _context10.p = 2;
            _context10.n = 3;
            return db.doc(P('merge') + '/' + g.id).set(md);
          case 3:
            _context10.n = 4;
            return db.doc(P('tvs') + '/' + k.id).set(kd);
          case 4:
            _context10.n = 5;
            return db.doc(P('tvs') + '/' + g.id).set(gd);
          case 5:
            _context10.n = 6;
            return db.doc(P('acc') + '/' + k.id).set(ad);
          case 6:
            _i2 = 0, _Object$keys = Object.keys(phs);
          case 7:
            if (!(_i2 < _Object$keys.length)) {
              _context10.n = 9;
              break;
            }
            pk = _Object$keys[_i2];
            ph = phs[pk];
            if (!(ph && ph.tv === g.id)) {
              _context10.n = 8;
              break;
            }
            nd = Object.assign({}, ph, {
              tv: k.id,
              tvl: "".concat(tvName(k), " ").concat(k.size ? k.size + '"' : '').replace(/\s+/g, ' ').trim()
            });
            delete nd.pending;
            phs[pk] = nd;
            mark('photos', pk, nd);
            _context10.n = 8;
            return db.doc(P('photos') + '/' + pk).set(nd);
          case 8:
            _i2++;
            _context10.n = 7;
            break;
          case 9:
            _i3 = 0, _Object$keys2 = Object.keys(cms);
          case 10:
            if (!(_i3 < _Object$keys2.length)) {
              _context10.n = 12;
              break;
            }
            ck = _Object$keys2[_i3];
            c = cms[ck];
            if (!(c && c.tv === g.id)) {
              _context10.n = 11;
              break;
            }
            _nd = Object.assign({}, c, {
              tv: k.id,
              tvl: "".concat(tvName(k), " ").concat(k.size ? k.size + '"' : '').replace(/\s+/g, ' ').trim()
            });
            cms[ck] = _nd;
            mark('comments', ck, _nd);
            _context10.n = 11;
            return db.doc(P('comments') + '/' + ck).set(_nd);
          case 11:
            _i3++;
            _context10.n = 10;
            break;
          case 12:
            _context10.n = 13;
            return addLog(k.room, "".concat(k.size ? k.size + '" ' : '').concat(kd.serial, " Merged"), tvLbl(g), tvLbl(k));
          case 13:
            flash('Merged');
            render();
            if (cur) openRoom(cur, true);
            _context10.n = 15;
            break;
          case 14:
            _context10.p = 14;
            _t15 = _context10.v;
            delete LOC.merge[g.id];
            if (prevM) mrg[g.id] = prevM;else delete mrg[g.id];
            ['k', 'g'].forEach(function (x) {
              var id = x === 'k' ? k.id : g.id;
              delete LOC.tvs[id];
              if (prevT[x]) tst[id] = prevT[x];else delete tst[id];
            });
            delete LOC.acc[k.id];
            if (prevA) accs[k.id] = prevA;else delete accs[k.id];
            render();
            if (cur) openRoom(cur, true);
            flash('Merge not saved. Check signal.', 1);
          case 15:
            return _context10.a(2);
        }
      }, _callee1, null, [[2, 14]]);
    }));
    function doMerge() {
      return _doMerge.apply(this, arguments);
    }
    return doMerge;
  }();
  var dupHtml = function dupHtml(t) {
    if (mrgAsk && (mrgAsk.a === t.id || mrgAsk.b === t.id)) return mrgHtml();
    var k = nser(t.ser || t.serial);
    var sm = t.flags.includes('dup');
    var o = T.filter(function (x) {
      return x.id !== t.id && (sm ? k && nser(x.ser || x.serial) === k : x.room === t.room && x.spot === t.spot && x.flags.includes('twin'));
    });
    return "<div class=\"dupw\"><div class=\"small\">".concat(sm ? 'Same serial ' + esc(t.ser || t.serial) + ' is also on:' : 'Same spot in the Sheet as:', "</div>").concat(o.map(function (x) {
      var rm = R[x.room];
      return "<div class=\"dupr\"><span>".concat(esc(rm ? rm.name : 'No room')).concat(tvName(x) ? ' · ' + esc(tvName(x)) : '', " \xB7 ").concat(esc(x.ser || x.serial || 'No serial'), "</span>").concat(x.room === t.room ? "<span class=\"dupb\">".concat(db && !x.slot && !t.slot ? "<button class=\"btn sm\" data-mrg=\"".concat(esc(t.id), "|").concat(esc(x.id), "\">Merge</button>") : '', "<button class=\"btn sm\" data-dupgo=\"").concat(esc(x.id), "\">Go</button></span>") : rm ? "<button class=\"btn sm\" data-r=\"".concat(esc(x.room), "\">Open</button>") : '', "</div>");
    }).join('') || '<div class="small">No other TV now. Fixed.</div>').concat(o.length ? "<div class=\"small\">".concat(sm ? o.some(function (x) {
      return x.room === t.room;
    }) ? 'Same TV twice? Merge. Different TVs? Fix the wrong serial.' : 'Fix the wrong serial, typed or scanned. The tag clears once they differ.' : 'Check on site and fix the location in the Sheet.', "</div>") : '', "</div>");
  };
  var tileOf = function tileOf(p, lb) {
    return "<button class=\"tile on\" data-ph=\"".concat(esc(p.key), "\" aria-label=\"").concat(lb, " photo\"><img src=\"").concat(esc(purl(p)), "\" alt=\"\">").concat(lb ? "<span class=\"tl\">".concat(lb, "</span>") : '').concat(p.pending ? '<span class="tl wait">Waiting</span>' : assets ? "<span class=\"rm\" data-phrm=\"".concat(esc(p.key), "\" data-back=\"room\" role=\"button\" aria-label=\"Delete photo\">\xD7</span>") : '', "</button>");
  };
  var slots = function slots(t, ks, extra) {
    if (!R[t.room]) return '';
    var ps = photosOf(t.room).filter(function (p) {
      return p.tv === t.id;
    });
    var used = {};
    var tl = (ks || Object.keys(KD)).map(function (k) {
      var m = ps.filter(function (p) {
        return p.kind === k;
      });
      var p = m[m.length - 1];
      if (p) {
        used[p.key] = 1;
        return tileOf(p, KS[k]);
      }
      return assets ? "<button class=\"tile\" data-addph=\"".concat(esc(t.room), "\" data-phtv=\"").concat(esc(t.id), "\" data-kind=\"").concat(k, "\" aria-label=\"Add ").concat(KD[k], " photo\">").concat(CAM, "<span class=\"tl\">").concat(KS[k], "</span></button>") : '';
    }).join('');
    ps.filter(function (p) {
      return p.kind && !(ks || []).includes(p.kind);
    }).forEach(function (p) {
      return used[p.key] = 1;
    });
    var ex = extra === false ? '' : ps.filter(function (p) {
      return !used[p.key];
    }).map(function (p) {
      return tileOf(p, p.kind && KS[p.kind] || '');
    }).join('');
    return tl || ex ? "<div class=\"tiles\">".concat(tl).concat(ex, "</div>") : '';
  };
  var labLine = function labLine(t) {
    var L = labRes[t.id];
    if (!L) return '';
    var cur = t.ser || '';
    if (!L.codes.length) return '<div class="lab">No barcode read</div>';
    var m = cur && L.codes.find(function (c) {
      return labHit(cur, c);
    });
    if (m) return "<div class=\"lab ok\">".concat(L.filled && norm(L.filled) === norm(cur) ? 'Filled from label' : 'Label matches', "</div>");
    var c = L.codes.find(function (c) {
      return /[A-Z]/i.test(c) && /\d/.test(c);
    }) || L.codes[0];
    return "<div class=\"lab bad\"><span>Label reads ".concat(esc(c), "</span><button class=\"btn sm\" data-labuse=\"").concat(esc(t.id), "\" data-code=\"").concat(esc(c), "\">Use</button></div>");
  };
  var tvCm = function tvCm(t) {
    return cmLines(t).map(function (x, i) {
      return isIss(x) ? "<div class=\"cm iss\"><div><span class=\"itag\">Issue</span> ".concat(esc(issTx(x)), "</div><button class=\"btn sm\" data-tvdone=\"").concat(esc(t.id), "\" data-i=\"").concat(i, "\">Resolved</button></div>") : "<div class=\"cm gen\"><div><i class=\"cmd\"></i> ".concat(esc(x), "</div><button class=\"btn sm\" data-tvdone=\"").concat(esc(t.id), "\" data-i=\"").concat(i, "\">Clear</button></div>");
    }).join('') + "<div class=\"cmbox\"><div class=\"seg\" role=\"group\" aria-label=\"Comment type\"><button class=\"on\" data-cty=\"gen\" aria-pressed=\"true\">General</button><button data-cty=\"iss\" data-ctiss aria-pressed=\"false\">Issue</button></div><div class=\"cmw\"><textarea class=\"in cmtx\" rows=\"1\" placeholder=\"Comment\" aria-label=\"Comment on this TV\"></textarea><button class=\"btn sm pri\" data-tvadd=\"".concat(esc(t.id), "\">Post</button></div></div>");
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
  var photosOf = function photosOf(id) {
    var r = R[id];
    var a = [];
    (r && r.photos || []).forEach(function (p, i) {
      return a.push(Object.assign({}, p, {
        key: 'r' + i
      }));
    });
    Object.keys(phs).forEach(function (k) {
      var p = phs[k];
      if (p && p.room === id) a.push(Object.assign({}, p, {
        key: 'c' + k
      }));
    });
    return a.sort(function (x, y) {
      var u = String(x.iso || x.at || ''),
        v = String(y.iso || y.at || '');
      return u < v ? -1 : u > v ? 1 : 0;
    });
  };
  var photoHtml = function photoHtml(r, rm, tv, back) {
    var L = photosOf(r.id).filter(function (p) {
      return tv === 'ALL' || (tv ? p.tv === tv : !p.tv);
    });
    if (!L.length) return '';
    return "<div class=\"ph\">".concat(L.map(function (p, i) {
      return "<button data-ph=\"".concat(esc(p.key), "\" aria-label=\"Photo ").concat(i + 1, "\"><img src=\"").concat(esc(purl(p)), "\" alt=\"\">").concat(p.kind && KD[p.kind] ? "<span class=\"pk\">".concat(KD[p.kind], "</span>") : '').concat(p.pending ? '<span class="pk wait">Waiting</span>' : '').concat(rm && !p.pending ? "<span class=\"rm\" data-phrm=\"".concat(esc(p.key), "\" data-back=\"").concat(back || 'edit', "\" role=\"button\" aria-label=\"Delete photo\">\xD7</span>") : '', "</button>");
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
    show("<div class=\"sh\"><h3>".concat(esc(r.name), "</h3>").concat(X, "</div>\n <div class=\"meta\"><span><span class=\"dot ").concat(s.st, "\" style=\"display:inline-block;vertical-align:-1px\"></span> ").concat(ST[s.st], " \xB7 ").concat(esc(r.area)).concat(r.perm ? ' · Permanent install' : '').concat(hl ? ' · Plan match is a guess' : '', "</span><button class=\"btn sm\" data-edit=\"").concat(esc(id), "\">Edit room</button></div><div class=\"chips sum1\">").concat(function (n) {
      return SZ.filter(function (z) {
        return n[z];
      }).map(function (z) {
        return "<span class=\"pill\">".concat(z, "\" x").concat(n[z], "</span>");
      }).join('');
    }(needOf(r))).concat(r.perm ? '<span class="pill ok">Fixed</span>' : s.need ? "<span class=\"pill\">Delivered ".concat(Math.min(s.dl, s.need), "/").concat(s.need, "</span><span class=\"pill ").concat(s.st === 'g' ? 'ok' : '', "\">Installed ").concat(Math.min(s.ok, s.need), "/").concat(s.need, "</span>") : '').concat(s.dn ? "<span class=\"pill ".concat(s.dok >= s.dn ? 'ok' : '', "\">Decoders installed ").concat(s.dok, "/").concat(s.dn, "</span>") : '').concat(d.spare ? "<span class=\"pill\">Spare decoders ".concat(d.spare, "</span>") : '', "</div>\n <div class=\"msg\" id=\"r-msg\"></div>\n ").concat(s.tv.length ? '<h2>TVs</h2>' : '').concat(_toConsumableArray(s.tv).sort(function (a, b) {
      return (a.no || 99) - (b.no || 99);
    }).map(function (t) {
      return tvSum(t, id);
    }).join('') || '<p class="small">No TVs logged for this room</p>', "\n <h2>Room</h2><div class=\"tv rbox\"><section class=\"sec\"><h4>General shots").concat(photosOf(id).filter(function (p) {
      return !p.tv;
    }).length ? ' ' + photosOf(id).filter(function (p) {
      return !p.tv;
    }).length : '', "</h4><div class=\"sb\"><div class=\"ph\">").concat(photoHtml(r, !!assets, null, 'room').replace(/^<div class="ph">|<\/div>$/g, '')).concat(assets ? "<button class=\"addt\" data-gen=\"".concat(esc(id), "\">").concat(CAM, "<span>Add</span></button>") : '', "</div>\n </div></section><section class=\"sec\"><h4>Room Notes</h4><div class=\"sb\">").concat(roomNotes(r)).concat(legacyCm(id), "\n <div class=\"cmbox\"><div class=\"seg\" role=\"group\" aria-label=\"Note type\"><button class=\"on\" data-cty=\"gen\" aria-pressed=\"true\">General</button><button data-cty=\"iss\" data-ctiss aria-pressed=\"false\">Issue</button></div><div class=\"cmw\"><textarea class=\"in cmtx\" id=\"rn-txt\" rows=\"1\" placeholder=\"Room note\" data-ph=\"Room note\" aria-label=\"Add a room note\"></textarea><button class=\"btn sm pri\" data-rnadd=\"").concat(esc(id), "\">Post</button></div></div></div></section></div>"), quiet);
  };
  var roomNotes = function roomNotes(r) {
    var L = noteLines(r);
    return L.map(function (x, i) {
      return isIss(x) ? "<div class=\"cm iss\"><div><span class=\"itag\">Issue</span> ".concat(esc(issTx(x)), "</div><button class=\"btn sm\" data-rndone=\"").concat(esc(r.id), "\" data-i=\"").concat(i, "\">Resolved</button></div>") : "<div class=\"cm gen\"><div>".concat(appLine(x) ? '<i class="cmd"></i> ' : '').concat(esc(x), "</div><button class=\"btn sm\" data-rndone=\"").concat(esc(r.id), "\" data-i=\"").concat(i, "\">Clear</button></div>");
    }).join('');
  };
  var legacyCm = function legacyCm(id) {
    var l = Object.keys(cms).filter(function (k) {
      return cms[k].room === id && !cms[k].tv && !cms[k].done;
    });
    return l.length ? cmHtml(id).replace(/<div class="cm done">[\s\S]*?<\/div><\/div>/g, '') : '';
  }; // Room Complete is automatic: saved for the sheet's Complete column whenever it changes.
  var syncReady = function syncReady() {
    if (!db || !gotT || !gotR || qn) return;
    D.rooms.forEach(function (b) {
      var r = R[b.id];
      if (!r || rdyBusy[r.id]) return;
      var done = roomStat(r).st === 'g';
      if (!!r.ready === done) return;
      if (!ov[r.id] && !done) return;
      rdyBusy[r.id] = 1;
      var rd = {
        need: r.need,
        dec: r.dec,
        note: r.note || '',
        ready: done,
        photos: r.photos || [],
        at: new Date().toISOString(),
        by: me || 'App'
      };
      ov[r.id] = rd;
      mark('rooms', r.id, rd);
      db.doc(P('rooms') + '/' + r.id).set(rd).catch(function () {}).then(function () {
        setTimeout(function () {
          delete rdyBusy[r.id];
        }, 30000);
      });
    });
  };
  var setRoom = /*#__PURE__*/function () {
    var _setRoom = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(id, patch, what, from, to) {
      var r, rd, prev, _t16, _t17;
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.p = _context11.n) {
          case 0:
            r = R[id];
            if (!(!r || !db)) {
              _context11.n = 1;
              break;
            }
            return _context11.a(2);
          case 1:
            rd = _objectSpread(_objectSpread({
              need: r.need,
              dec: r.dec,
              note: r.note || '',
              ready: !!r.ready,
              photos: r.photos || []
            }, patch), {}, {
              at: new Date().toISOString(),
              by: me
            });
            prev = ov[id];
            ov[id] = rd;
            mark('rooms', id, rd);
            render();
            _context11.p = 2;
            _t16 = saved;
            _context11.n = 3;
            return db.doc(P('rooms') + '/' + id).set(rd);
          case 3:
            _t16(_context11.v, 'Saved');
            _context11.n = 4;
            return addLog(id, what, from, to);
          case 4:
            _context11.n = 6;
            break;
          case 5:
            _context11.p = 5;
            _t17 = _context11.v;
            if (prev) ov[id] = prev;else delete ov[id];
            delete LOC.rooms[id];
            render();
            flash('Not saved. Check signal.', 1);
          case 6:
            return _context11.a(2);
        }
      }, _callee10, null, [[2, 5]]);
    }));
    function setRoom(_x11, _x12, _x13, _x14, _x15) {
      return _setRoom.apply(this, arguments);
    }
    return setRoom;
  }();
  var openEdit = function openEdit(id) {
    var r = R[id];
    editing = id;
    cur = id;
    var d = r.dec || {};
    show("<div class=\"sh\"><h3>Edit ".concat(esc(r.name), "</h3>").concat(X, "</div><div class=\"meta\">").concat(esc(Y), "</div>\n <label>TVs needed</label><div class=\"grid3\">").concat(SZ.map(function (z) {
      return "<div><label for=\"e-".concat(z, "\">").concat(z, "\"</label><input class=\"in\" data-ef id=\"e-").concat(z, "\" type=\"number\" inputmode=\"numeric\" min=\"0\" value=\"").concat(+r.need[z] || 0, "\"></div>");
    }).join(''), "</div>\n <label>Decoders</label><div class=\"grid3\">").concat([['in', 'In'], ['todo', 'To do'], ['spare', 'Spare']].map(function (_ref5) {
      var _ref6 = _slicedToArray(_ref5, 2),
        k = _ref6[0],
        l = _ref6[1];
      return "<div><label for=\"e-d".concat(k, "\">").concat(l, "</label><input class=\"in\" data-ef id=\"e-d").concat(k, "\" type=\"number\" inputmode=\"numeric\" min=\"0\" value=\"").concat(+d[k] || 0, "\"></div>");
    }).join(''), "</div>\n \n ").concat(photosOf(id).length ? '<label>Photos</label>' : '').concat(photoHtml(r, true, 'ALL'), "\n <div class=\"msg\" id=\"e-msg\">Changes save on their own</div>\n <button class=\"btn pri\" style=\"width:100%;margin-top:10px\" data-r=\"").concat(esc(id), "\">Done</button>"));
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
  var openPhoto = function openPhoto(id, k) {
    var p = photosOf(id).find(function (x) {
      return x.key === k;
    });
    if (!p) return;
    show("<div class=\"sh\"><h3>".concat(esc(R[id].name)).concat(p.tvl ? ' · ' + esc(p.tvl) : '').concat(p.kind && KD[p.kind] ? ' · ' + KD[p.kind] : '', "</h3>").concat(X, "</div><div class=\"meta\">").concat(esc(p.at || '')).concat(p.by ? ' · ' + esc(p.by) : '').concat(p.pending ? ' · Waiting for signal' : '', "</div><img class=\"big\" src=\"").concat(esc(purl(p)), "\" alt=\"Room photo\"><button class=\"btn\" style=\"width:100%;margin-top:10px\" data-r=\"").concat(esc(id), "\">Back</button>"));
  };
  var close = function close() {
    $('veil').hidden = true;
    cur = null;
    editing = null;
  };
  var setAcc = /*#__PURE__*/function () {
    var _setAcc = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(key, f, v, el) {
      var t, prev, o, st, doc, nm, L, rs, _i4, _Object$keys3, k, _t18;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.p = _context12.n) {
          case 0:
            t = T.find(function (t) {
              return t.id === key;
            });
            if (t) {
              _context12.n = 1;
              break;
            }
            return _context12.a(2);
          case 1:
            if (db) {
              _context12.n = 2;
              break;
            }
            el && (el.checked = !v);
            return _context12.a(2);
          case 2:
            prev = accs[key];
            o = {
              remote: false,
              feet: false,
              bracket: false,
              hdmi: false
            };
            Object.assign(o, prev || {});
            st = {
              remote: !!o.remote,
              feet: !!o.feet,
              bracket: !!o.bracket,
              hdmi: !!o.hdmi
            };
            if (f === 'mount') {
              st.bracket = v === 'bracket';
              st.feet = v === 'feet';
            } else st[f] = !!v;
            doc = Object.assign(st, {
              room: t.room,
              at: new Date().toISOString(),
              by: me
            });
            accs[key] = doc;
            mark('acc', key, doc);
            render();
            nm = "".concat(t.size ? t.size + '" ' : '').concat(t.ser || t.serial || 'TV');
            L = {
              remote: 'Remote',
              feet: 'Feet',
              bracket: 'Bracket',
              hdmi: 'HDMI'
            };
            _context12.p = 3;
            _context12.n = 4;
            return db.doc(P('acc') + '/' + key).set(doc);
          case 4:
            rs = _context12.v;
            saved(rs, 'Saved');
            _i4 = 0, _Object$keys3 = Object.keys(L);
          case 5:
            if (!(_i4 < _Object$keys3.length)) {
              _context12.n = 7;
              break;
            }
            k = _Object$keys3[_i4];
            if (!(!!o[k] !== doc[k])) {
              _context12.n = 6;
              break;
            }
            _context12.n = 6;
            return addLog(t.room, nm + ' ' + L[k], o[k] ? 'Yes' : 'No', doc[k] ? 'Yes' : 'No');
          case 6:
            _i4++;
            _context12.n = 5;
            break;
          case 7:
            _context12.n = 9;
            break;
          case 8:
            _context12.p = 8;
            _t18 = _context12.v;
            delete LOC.acc[key];
            if (prev) accs[key] = prev;else delete accs[key];
            render();
            flash('Not saved. Check signal and try again.', 1);
          case 9:
            return _context12.a(2);
        }
      }, _callee11, null, [[3, 8]]);
    }));
    function setAcc(_x16, _x17, _x18, _x19) {
      return _setAcc.apply(this, arguments);
    }
    return setAcc;
  }();
  var setTV = /*#__PURE__*/function () {
    var _setTV = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(key, f, v, el) {
      var t, prev, st, o, doc, wasDup, nm, L, rs, t2, _i5, _Object$keys4, k, _t19;
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.p = _context13.n) {
          case 0:
            t = T.find(function (t) {
              return t.id === key;
            });
            if (t) {
              _context13.n = 1;
              break;
            }
            return _context13.a(2);
          case 1:
            if (db) {
              _context13.n = 2;
              break;
            }
            el && (el.checked = !v);
            return _context13.a(2);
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
            if (f === 'all') {
              if (v) {
                st.del = st.inst = st.ddel = st.dinst = st.hdmi = st.hdel = true;
              } else {
                st.inst = st.dinst = st.hdmi = false;
              }
            } else st[f] = v;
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
            wasDup = t.flags.includes('dup');
            tst[key] = doc;
            mark('tvs', key, doc);
            if (f !== 'dec' && f !== 'ser') render();else if (f === 'ser') render();
            nm = "".concat(t.size ? t.size + '" ' : '').concat(doc.serial || 'TV');
            L = {
              del: 'TV Delivered',
              inst: 'TV Installed',
              ddel: 'Decoder Delivered',
              dinst: 'Decoder Installed',
              hdmi: 'Decoder HDMI Installed',
              hdel: 'HDMI Installed',
              dec: 'Decoder S/N',
              ser: 'TV serial',
              cmt: 'comment'
            };
            _context13.p = 3;
            _context13.n = 4;
            return db.doc(P('tvs') + '/' + key).set(doc);
          case 4:
            rs = _context13.v;
            saved(rs, 'Saved');
            if (!(f === 'ser' && wasDup)) {
              _context13.n = 5;
              break;
            }
            t2 = T.find(function (x) {
              return x.id === key;
            });
            if (!(t2 && !t2.flags.includes('dup'))) {
              _context13.n = 5;
              break;
            }
            _context13.n = 5;
            return addLog(t.room, nm + ' Duplicate cleared', String(o.ser || ''), String(doc.ser || ''));
          case 5:
            _i5 = 0, _Object$keys4 = Object.keys(L);
          case 6:
            if (!(_i5 < _Object$keys4.length)) {
              _context13.n = 8;
              break;
            }
            k = _Object$keys4[_i5];
            if (!(k in doc && (typeof doc[k] === 'boolean' ? !!o[k] !== doc[k] : o[k] !== doc[k]))) {
              _context13.n = 7;
              break;
            }
            _context13.n = 7;
            return addLog(t.room, nm + ' ' + L[k], k === 'dec' || k === 'ser' || k === 'cmt' ? String(o[k]).slice(0, 120) : o[k] ? 'Yes' : 'No', k === 'dec' || k === 'ser' || k === 'cmt' ? String(doc[k]).slice(0, 120) : doc[k] ? 'Yes' : 'No');
          case 7:
            _i5++;
            _context13.n = 6;
            break;
          case 8:
            _context13.n = 10;
            break;
          case 9:
            _context13.p = 9;
            _t19 = _context13.v;
            delete LOC.tvs[key];
            if (prev) tst[key] = prev;else delete tst[key];
            render();
            flash('Not saved. Check signal and try again.', 1);
          case 10:
            return _context13.a(2);
        }
      }, _callee12, null, [[3, 9]]);
    }));
    function setTV(_x20, _x21, _x22, _x23) {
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
    var _addCm = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(id, tv, btn) {
      var tx, text, at, cid, tt, doc, _t20, _t21;
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.p = _context14.n) {
          case 0:
            tx = btn && btn.parentNode.querySelector('textarea') || $('cm-txt');
            text = (tx && tx.value || '').trim();
            if (!(!text || !db)) {
              _context14.n = 1;
              break;
            }
            return _context14.a(2);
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
              doc.tvl = tt ? "".concat(tvName(tt), " ").concat(tt.size ? tt.size + '"' : '').replace(/\s+/g, ' ').trim() : 'TV';
            }
            cms[cid] = doc;
            mark('comments', cid, doc);
            tx.value = '';
            render();
            _context14.p = 2;
            _t20 = saved;
            _context14.n = 3;
            return db.doc(P('comments') + '/' + cid).set(doc);
          case 3:
            _t20(_context14.v, 'Posted');
            _context14.n = 4;
            return addLog(id, doc.tvl ? doc.tvl + ' comment' : 'Comment added', '', text.slice(0, 120));
          case 4:
            _context14.n = 6;
            break;
          case 5:
            _context14.p = 5;
            _t21 = _context14.v;
            delete LOC.comments[cid];
            delete cms[cid];
            render();
            flash('Comment not saved. Check signal.', 1);
          case 6:
            return _context14.a(2);
        }
      }, _callee13, null, [[2, 5]]);
    }));
    function addCm(_x24, _x25, _x26) {
      return _addCm.apply(this, arguments);
    }
    return addCm;
  }();
  var doneCm = /*#__PURE__*/function () {
    var _doneCm = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(cid) {
      var c, doc, _t22, _t23;
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.p = _context15.n) {
          case 0:
            c = cms[cid];
            if (!(!c || !db)) {
              _context15.n = 1;
              break;
            }
            return _context15.a(2);
          case 1:
            doc = Object.assign({}, c, {
              done: true,
              doneBy: me,
              doneAt: new Date().toISOString()
            });
            cms[cid] = doc;
            mark('comments', cid, doc);
            render();
            _context15.p = 2;
            _t22 = saved;
            _context15.n = 3;
            return db.doc(P('comments') + '/' + cid).set(doc);
          case 3:
            _t22(_context15.v, 'Marked done');
            _context15.n = 4;
            return addLog(c.room, 'Comment done', c.text.slice(0, 80), '');
          case 4:
            _context15.n = 6;
            break;
          case 5:
            _context15.p = 5;
            _t23 = _context15.v;
            delete LOC.comments[cid];
            cms[cid] = c;
            render();
            flash('Not saved. Check signal.', 1);
          case 6:
            return _context15.a(2);
        }
      }, _callee14, null, [[2, 5]]);
    }));
    function doneCm(_x27) {
      return _doneCm.apply(this, arguments);
    }
    return doneCm;
  }();
  var setView = function setView(v) {
    view = v;
    $('qbar').hidden = !['l1', 'site', 'rooms'].includes(v);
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
  var roomTvs = function roomTvs(r) {
    return _toConsumableArray(roomStat(r).tv).filter(function (t) {
      return !t.flags.includes('notv');
    }).sort(function (a, b) {
      return (a.no || 99) - (b.no || 99);
    });
  };
  var leftItems = function leftItems(all) {
    var out = [];
    D.rooms.map(function (b) {
      return R[b.id];
    }).filter(function (r) {
      return r && !r.perm && r.area !== SKIP && (all || sfOk(r));
    }).forEach(function (r) {
      var s = roomStat(r);
      roomTvs(r).forEach(function (t, i) {
        var m = [];
        if (!t.del) m.push('TV Delivered');
        if (!t.inst) m.push('TV Installed');
        if (t.dec || i < s.dn) {
          if (!t.ddel) m.push('Decoder Delivered');
          if (!t.dinst) m.push('Decoder Installed');
          if (!t.ahd) m.push('HDMI');
        }
        if (m.length) out.push({
          r: r,
          t: t,
          m: m
        });
      });
    });
    return out;
  };
  var drawLeft = function drawLeft() {
    var el = $('leftlist');
    if (!el) return;
    var L = leftItems();
    var n = L.reduce(function (a, x) {
      return a + x.m.length;
    }, 0);
    var areas = _toConsumableArray(new Set(L.map(function (x) {
      return x.r.area;
    }))).sort(function (a, b) {
      return aRank(a) - aRank(b);
    });
    $('leftinfo').textContent = n ? "".concat(n, " ticks left in ").concat(new Set(L.map(function (x) {
      return x.r.id;
    })).size, " rooms") : 'All ticked';
    el.innerHTML = areas.map(function (a) {
      var xs = L.filter(function (x) {
        return x.r.area === a;
      });
      return "<h2>".concat(esc(a), " <span class=\"small\">").concat(xs.reduce(function (q, x) {
        return q + x.m.length;
      }, 0), " left</span></h2><div class=\"list\">").concat(xs.map(function (x) {
        return "<button class=\"row\" data-r=\"".concat(esc(x.r.id), "\"><span class=\"pill\">").concat(esc(tvName(x.t)), " ").concat(x.t.size ? x.t.size + '"' : '', "</span><span class=\"nm\">").concat(esc(x.r.name), "<span class=\"sub\">").concat(esc(x.m.join(', ')), "</span></span></button>");
      }).join(''), "</div>");
    }).join('') || '<p class="small">Nothing left to tick</p>';
  }; // handover report
  var loadPdf = function loadPdf() {
    return jsp || (jsp = new Promise(function (ok, no) {
      if (window.jspdf) return ok(window.jspdf);
      var sc = document.createElement('script');
      sc.src = 'jspdf.umd.min.js';
      sc.onload = function () {
        return window.jspdf ? ok(window.jspdf) : no(new Error('PDF tool failed'));
      };
      sc.onerror = function () {
        jsp = null;
        no(new Error('PDF tool did not load. Check signal.'));
      };
      document.head.appendChild(sc);
    }));
  };
  var thumb = function thumb(url) {
    return new Promise(function (ok, no) {
      setTimeout(no, window.QTCSHRINKMS || 20000);
      var i = new Image();
      if (!/^data:/.test(url)) i.crossOrigin = 'anonymous';
      i.onload = function () {
        try {
          var sc = Math.min(1, 420 / Math.max(i.width, i.height));
          var c = document.createElement('canvas');
          c.width = Math.round(i.width * sc);
          c.height = Math.round(i.height * sc);
          c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
          ok({
            d: c.toDataURL('image/jpeg', .6),
            w: c.width,
            h: c.height
          });
        } catch (e) {
          no(e);
        }
      };
      i.onerror = no;
      i.src = url;
    });
  };
  var pdfFonts = /*#__PURE__*/function () {
    var _pdfFonts = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(pdf) {
      var fs, ok, _i6, _fs, _fs$_i, f, n, w, r, _t28, _t29, _t30, _t31, _t32;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.p = _context16.n) {
          case 0:
            fs = [['Montserrat-Regular.ttf', 'Mont', 'normal'], ['Montserrat-Bold.ttf', 'Mont', 'bold'], ['EurostileExtended-Bold.ttf', 'Euro', 'bold']];
            ok = 0;
            _i6 = 0, _fs = fs;
          case 1:
            if (!(_i6 < _fs.length)) {
              _context16.n = 8;
              break;
            }
            _fs$_i = _slicedToArray(_fs[_i6], 3), f = _fs$_i[0], n = _fs$_i[1], w = _fs$_i[2];
            _context16.p = 2;
            _context16.n = 3;
            return fetch('fonts/' + f);
          case 3:
            r = _context16.v;
            if (r.ok) {
              _context16.n = 4;
              break;
            }
            return _context16.a(3, 7);
          case 4:
            _t28 = pdf;
            _t29 = _t28.addFileToVFS;
            _t30 = f;
            _t31 = b64;
            _context16.n = 5;
            return r.arrayBuffer();
          case 5:
            _t29.call(_t28, _t30, _t31(_context16.v));
            pdf.addFont(f, n, w);
            ok++;
            _context16.n = 7;
            break;
          case 6:
            _context16.p = 6;
            _t32 = _context16.v;
          case 7:
            _i6++;
            _context16.n = 1;
            break;
          case 8:
            return _context16.a(2, ok === 3);
        }
      }, _callee15, null, [[2, 6]]);
    }));
    function pdfFonts(_x28) {
      return _pdfFonts.apply(this, arguments);
    }
    return pdfFonts;
  }();
  var navyImg = function navyImg(url) {
    return new Promise(function (ok, no) {
      var i = new Image();
      i.onload = function () {
        try {
          var c = document.createElement('canvas');
          c.width = i.width;
          c.height = i.height;
          var g = c.getContext('2d');
          g.fillStyle = '#09205e';
          g.fillRect(0, 0, c.width, c.height);
          g.drawImage(i, 0, 0);
          ok({
            d: c.toDataURL('image/jpeg', .92),
            w: i.width,
            h: i.height
          });
        } catch (e) {
          no(e);
        }
      };
      i.onerror = no;
      i.src = url;
    });
  };
  var makeReport = /*#__PURE__*/function () {
    var _makeReport = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16() {
      var m, J, pdf, W, M, BOT, _y, LT, FB, FD, ink, navy, room, line, rs, st, need, dn, dl, ok, ddl, dok, tot, pc, lg, lw, order, lastA, jobs, _iterator3, _step3, _loop2, it, ri, _rs, sd, _lg, k, j, im, sc, n, _k, u, d, fn, _t33, _t34, _t35, _t36;
      return _regenerator().w(function (_context18) {
        while (1) switch (_context18.p = _context18.n) {
          case 0:
            m = $('leftmsg');
            m.textContent = 'Building report…';
            _context18.p = 1;
            _context18.n = 2;
            return loadPdf();
          case 2:
            J = _context18.v;
            pdf = new J.jsPDF({
              unit: 'mm',
              format: 'a4'
            });
            W = 210, M = 12, BOT = 282;
            _y = M + 4;
            _context18.n = 3;
            return pdfFonts(pdf);
          case 3:
            LT = _context18.v;
            FB = LT ? 'Mont' : 'helvetica', FD = LT ? 'Euro' : 'helvetica';
            ink = function ink() {
              return pdf.setTextColor(22, 41, 79);
            }, navy = function navy() {
              return pdf.setTextColor(9, 32, 94);
            };
            room = function room(h) {
              if (_y + h > BOT) {
                pdf.addPage();
                _y = M + 4;
              }
            };
            line = function line(txt, sz, b, gap, f) {
              sz = sz || 10;
              pdf.setFontSize(sz);
              pdf.setFont(f || FB, b ? 'bold' : 'normal');
              if (b) navy();else ink();
              pdf.splitTextToSize(pt(txt), W - 2 * M).forEach(function (l) {
                room(sz * .42);
                pdf.text(l, M, _y);
                _y += sz * .42;
              });
              _y += gap || 1;
            };
            rs = D.rooms.map(function (b) {
              return R[b.id];
            }).filter(function (r) {
              return r && r.area !== SKIP;
            });
            st = rs.map(roomStat);
            need = st.reduce(function (a, x) {
              return a + x.need;
            }, 0), dn = st.reduce(function (a, x) {
              return a + x.dn;
            }, 0), dl = st.reduce(function (a, x) {
              return a + Math.min(x.dl, x.need);
            }, 0), ok = st.reduce(function (a, x) {
              return a + Math.min(x.ok, x.need);
            }, 0), ddl = st.reduce(function (a, x) {
              return a + Math.min(x.ddl, x.dn);
            }, 0), dok = st.reduce(function (a, x) {
              return a + x.dok;
            }, 0);
            tot = need + dn, pc = function pc(x) {
              return tot ? Math.round(100 * x / tot) : 0;
            };
            pdf.setFillColor(9, 32, 94);
            pdf.rect(0, 0, W, 30, 'F');
            _context18.p = 4;
            _context18.n = 5;
            return navyImg('lt-logo.png');
          case 5:
            lg = _context18.v;
            lw = 44;
            pdf.addImage(lg.d, 'JPEG', M, 9, lw, lw * lg.h / lg.w);
            _context18.n = 7;
            break;
          case 6:
            _context18.p = 6;
            _t33 = _context18.v;
          case 7:
            pdf.setFont(FD, 'bold');
            pdf.setFontSize(15);
            pdf.setTextColor(255, 255, 255);
            pdf.text('QTC TV HANDOVER', W - M, 15, {
              align: 'right'
            });
            pdf.setFont(FB, 'normal');
            pdf.setFontSize(9);
            pdf.setTextColor(181, 191, 220);
            pdf.text(pt("".concat(Y, " - made ").concat(new Date().toLocaleString('en-AU'), " by ").concat(me)), W - M, 21.5, {
              align: 'right'
            });
            pdf.setFillColor(141, 198, 63);
            pdf.rect(0, 30, W, 1.2, 'F');
            _y = 42;
            line("Delivered ".concat(pc(dl + ddl), "%   Installed ").concat(pc(ok + dok), "%"), 12, 1, 1);
            line("TVs delivered ".concat(dl, "/").concat(need, ", installed ").concat(ok, "/").concat(need, ". Decoders delivered ").concat(ddl, "/").concat(dn, ", installed ").concat(dok, "/").concat(dn, ". Ticks left ").concat(leftItems(1).reduce(function (a, x) {
              return a + x.m.length;
            }, 0), "."), 10, 0, 4);
            order = rs.slice().sort(function (a, b) {
              return aRank(a.area) - aRank(b.area);
            });
            lastA = '';
            jobs = [];
            _iterator3 = _createForOfIteratorHelper(order);
            _context18.p = 8;
            _loop2 = /*#__PURE__*/_regenerator().m(function _loop2() {
              var r, s, tvs, ps, cw, iw, ih, col, _iterator4, _step4, p;
              return _regenerator().w(function (_context17) {
                while (1) switch (_context17.n) {
                  case 0:
                    r = _step3.value;
                    s = roomStat(r);
                    tvs = roomTvs(r);
                    ps = photosOf(r.id).filter(function (p) {
                      return purl(p);
                    });
                    if (!(!tvs.length && !s.need && !ps.length)) {
                      _context17.n = 1;
                      break;
                    }
                    return _context17.a(2, 1);
                  case 1:
                    if (r.area !== lastA) {
                      lastA = r.area;
                      room(20);
                      _y += 3;
                      line(String(r.area).toUpperCase(), 12, 1, 2, FD);
                    }
                    room(22);
                    pdf.setDrawColor(230, 232, 238);
                    pdf.setLineWidth(.3);
                    pdf.line(M, _y - 1, W - M, _y - 1);
                    _y += 4.5;
                    line(r.name, 12, 1, 0.5);
                    line("".concat(ST[s.st]).concat(r.perm ? ' (permanent)' : '', " - TVs installed ").concat(Math.min(s.ok, s.need), "/").concat(s.need, " - Decoders installed ").concat(s.dok, "/").concat(s.dn), 9, 0, 1.5);
                    tvs.forEach(function (t, i) {
                      room(12);
                      line("".concat(tvName(t), " ").concat(t.size ? t.size + '"' : '', "   TV serial: ").concat(t.ser || '-', "   Decoder: ").concat(t.dec || '-'), 10, 1, 0.3);
                      line("TV Delivered ".concat(yn(t.del), ", TV Installed ").concat(yn(t.inst)).concat(t.dec || i < s.dn ? ". Decoder Delivered ".concat(yn(t.ddel), ", Decoder Installed ").concat(yn(t.dinst), ", HDMI ").concat(yn(t.ahd)) : ''), 9, 0, 0.3);
                      cmLines(t).forEach(function (c) {
                        return line(isIss(c) ? 'OPEN ISSUE: ' + issTx(c) : 'Comments: ' + c, 9, isIss(c) ? 1 : 0, 0.3);
                      });
                      _y += 1;
                    });
                    noteLines(r).forEach(function (x) {
                      return line(isIss(x) ? 'Room issue: ' + issTx(x) : 'Room Notes: ' + x, 9, 0, 0.3);
                    });
                    Object.keys(cms).filter(function (k) {
                      return cms[k].room === r.id && !cms[k].tv && !cms[k].done;
                    }).forEach(function (k) {
                      return line('Room Notes: ' + cms[k].text, 9, 0, 0.3);
                    });
                    if (ps.length) {
                      cw = (W - 2 * M) / 4, iw = cw - 3, ih = iw * .75;
                      col = 0;
                      _y += 1;
                      _iterator4 = _createForOfIteratorHelper(ps);
                      try {
                        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
                          p = _step4.value;
                          if (col === 0) room(ih + 6);
                          jobs.push({
                            p: p,
                            page: pdf.getNumberOfPages(),
                            x: M + col * cw,
                            y: _y,
                            iw: iw,
                            ih: ih
                          });
                          pdf.setFontSize(7);
                          pdf.setFont(FB, 'normal');
                          ink();
                          pdf.text(pt("".concat(p.tvl || 'General').concat(p.kind && KD[p.kind] ? ' ' + KD[p.kind] : '')), M + col * cw, _y + ih + 3);
                          col++;
                          if (col === 4) {
                            col = 0;
                            _y += ih + 6;
                          }
                        }
                      } catch (err) {
                        _iterator4.e(err);
                      } finally {
                        _iterator4.f();
                      }
                      if (col) _y += ih + 6;
                    }
                    _y += 2;
                  case 2:
                    return _context17.a(2);
                }
              }, _loop2);
            });
            _iterator3.s();
          case 9:
            if ((_step3 = _iterator3.n()).done) {
              _context18.n = 12;
              break;
            }
            return _context18.d(_regeneratorValues(_loop2()), 10);
          case 10:
            if (!_context18.v) {
              _context18.n = 11;
              break;
            }
            return _context18.a(3, 11);
          case 11:
            _context18.n = 9;
            break;
          case 12:
            _context18.n = 14;
            break;
          case 13:
            _context18.p = 13;
            _t34 = _context18.v;
            _iterator3.e(_t34);
          case 14:
            _context18.p = 14;
            _iterator3.f();
            return _context18.f(14);
          case 15:
            it = T.filter(function (t) {
              return issuesOf(t).length;
            });
            ri = Object.values(R).filter(function (r) {
              return noteLines(r).some(isIss);
            });
            pdf.addPage();
            _y = M + 6;
            line('OPEN ISSUES', 14, 1, 3, FD);
            if (!it.length && !ri.length) line('No open issues', 9, 0, 0.5);
            ri.forEach(function (r) {
              return noteLines(r).filter(isIss).forEach(function (c) {
                return line("".concat(r.name, "  -  Room  -  ").concat(issTx(c)), 9, 0, 0.4);
              });
            });
            it.forEach(function (t) {
              return issuesOf(t).forEach(function (c) {
                return line("".concat((R[t.room] || {}).name || t.room, "  -  ").concat(tvName(t), " ").concat(t.size ? t.size + '"' : '', "  -  ").concat(issTx(c)), 9, 0, 0.4);
              });
            });
            _rs = logs.filter(function (l) {
              return /issue resolved$/.test(l.what || '');
            });
            if (_rs.length) {
              _y += 3;
              line("Resolved issues (".concat(_rs.length, ")"), 11, 1, 1.5);
              _rs.forEach(function (l) {
                return line("".concat(fmt(l.at), "  ").concat(l.by || '', "  -  ").concat(rn(l.room), ": ").concat(l.what.replace(/ issue resolved$/, ''), "  -  ").concat(l.from || ''), 9, 0, 0.4);
              });
            }
            sd = stockData();
            pdf.addPage();
            _y = M + 6;
            line('STOCKTAKE', 14, 1, 3, FD);
            sd.rows.forEach(function (x) {
              return line("".concat(x.z, "\": needed ").concat(x.need, ", listed ").concat(x.l).concat(x.short ? ' (short ' + x.short + ')' : '', ", found ").concat(x.f), 10, 0, 0.6);
            });
            _y += 3;
            line("Missing TVs (".concat(sd.miss.length, ")"), 11, 1, 1.5);
            if (!sd.miss.length) line('All found', 9, 0, 0.5);
            sd.miss.forEach(function (t) {
              return line("".concat(t.size || '?', "\"  ").concat(t.ser || t.serial || 'No serial', "  -  ").concat((R[t.room] || {}).name || 'No room').concat(tvName(t) ? ' - ' + tvName(t) : ''), 9, 0, 0.4);
            });
            pdf.addPage();
            _y = M + 6;
            line('CHANGE LOG', 14, 1, 3, FD);
            _lg = logs.slice().sort(function (a, b) {
              return String(a.at).localeCompare(String(b.at));
            });
            line("".concat(_lg.length, " changes, oldest first"), 9, 0, 2);
            _lg.forEach(function (l) {
              return line("".concat(fmt(l.at), "  ").concat(l.by || 'Someone', "  -  ").concat(l.room ? rn(l.room) + ': ' : '').concat(l.what).concat(l.from || l.to ? "  (".concat(l.from || '-', " to ").concat(l.to || '-', ")") : ''), 8.5, 0, 0.4);
            });
            k = 0;
          case 16:
            if (!(k < jobs.length)) {
              _context18.n = 21;
              break;
            }
            j = jobs[k];
            m.textContent = "Adding photos ".concat(k + 1, "/").concat(jobs.length, "\u2026");
            _context18.p = 17;
            _context18.n = 18;
            return thumb(purl(j.p));
          case 18:
            im = _context18.v;
            sc = Math.min(j.iw / im.w, j.ih / im.h);
            pdf.setPage(j.page);
            pdf.addImage(im.d, 'JPEG', j.x, j.y, im.w * sc, im.h * sc);
            _context18.n = 20;
            break;
          case 19:
            _context18.p = 19;
            _t35 = _context18.v;
            pdf.setPage(j.page);
            pdf.setFontSize(7);
            pdf.text('Photo not loaded', j.x, j.y + 4);
          case 20:
            k++;
            _context18.n = 16;
            break;
          case 21:
            n = pdf.getNumberOfPages();
            for (_k = 1; _k <= n; _k++) {
              pdf.setPage(_k);
              pdf.setFontSize(8);
              pdf.setFont(FB, 'normal');
              pdf.setTextColor(90, 101, 133);
              pdf.text("QTC TV handover ".concat(Y), M, 291);
              pdf.text("Leading Technology  |  page ".concat(_k, " of ").concat(n), W - M, 291, {
                align: 'right'
              });
            }
            u = URL.createObjectURL(pdf.output('blob'));
            d = new Date(), fn = "QTC TV handover ".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, '0'), "-").concat(String(d.getDate()).padStart(2, '0'), ".pdf");
            m.innerHTML = "<a class=\"btn pri\" style=\"display:inline-flex;align-items:center\" href=\"".concat(u, "\" target=\"_blank\" download=\"").concat(esc(fn), "\">Open PDF</a> <span class=\"small\">").concat(n, " pages, ").concat(jobs.length, " photos</span>");
            try {
              addLog('', 'Handover report made', '', "".concat(n, " pages"));
            } catch (e) {}
            _context18.n = 23;
            break;
          case 22:
            _context18.p = 22;
            _t36 = _context18.v;
            m.textContent = 'Report not made. ' + (_t36 && _t36.message || '');
          case 23:
            return _context18.a(2);
        }
      }, _callee16, null, [[17, 19], [8, 13, 14, 15], [4, 6], [1, 22]]);
    }));
    function makeReport() {
      return _makeReport.apply(this, arguments);
    }
    return makeReport;
  }();
  var addLog = /*#__PURE__*/function () {
    var _addLog = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(room, what, from, to) {
      var at, id, _t37;
      return _regenerator().w(function (_context19) {
        while (1) switch (_context19.p = _context19.n) {
          case 0:
            if (db) {
              _context19.n = 1;
              break;
            }
            return _context19.a(2);
          case 1:
            at = new Date().toISOString();
            id = at.replace(/[^0-9]/g, '') + Math.random().toString(36).slice(2, 6);
            _context19.p = 2;
            _context19.n = 3;
            return db.doc(P('log') + '/' + id).set({
              at: at,
              by: me,
              room: room || '',
              what: what,
              from: String(from !== null && from !== void 0 ? from : ''),
              to: String(to !== null && to !== void 0 ? to : '')
            });
          case 3:
            _context19.n = 5;
            break;
          case 4:
            _context19.p = 4;
            _t37 = _context19.v;
          case 5:
            return _context19.a(2);
        }
      }, _callee17, null, [[2, 4]]);
    }));
    function addLog(_x29, _x30, _x31, _x32) {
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
    var _loadNames = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18() {
      var ids, ps, _t38;
      return _regenerator().w(function (_context20) {
        while (1) switch (_context20.p = _context20.n) {
          case 0:
            return _context20.a(2);
          case 1:
            ids = _toConsumableArray(new Set(logs.map(function (l) {
              return l.by;
            }).filter(function (b) {
              return b && !(b in names);
            })));
            if (ids.length) {
              _context20.n = 2;
              break;
            }
            return _context20.a(2);
          case 2:
            nmBusy = true;
            _context20.p = 3;
            _context20.n = 4;
            return user.profiles(ids);
          case 4:
            ps = _context20.v;
            ids.forEach(function (i) {
              return names[i] = ps && ps[i] && ps[i].name || 'Someone';
            });
            _context20.n = 6;
            break;
          case 5:
            _context20.p = 5;
            _t38 = _context20.v;
            ids.forEach(function (i) {
              return names[i] = 'Someone';
            });
          case 6:
            nmBusy = false;
            drawLog();
          case 7:
            return _context20.a(2);
        }
      }, _callee18, null, [[3, 5]]);
    }));
    function loadNames() {
      return _loadNames.apply(this, arguments);
    }
    return loadNames;
  }();
  // room edit
  var saveRoom = /*#__PURE__*/function () {
    var _saveRoom = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(id) {
      var r, need, dec, note, ready, ch, rd, rs, _i7, _ch, c, _t40;
      return _regenerator().w(function (_context22) {
        while (1) switch (_context22.p = _context22.n) {
          case 0:
            r = R[id];
            if (db) {
              _context22.n = 1;
              break;
            }
            $('e-msg').textContent = 'Saving needs you signed in.';
            return _context22.a(2);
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
            note = r.note || '';
            ready = !!r.ready;
            ch = [];
            SZ.forEach(function (z) {
              if ((+r.need[z] || 0) !== (need[z] || 0)) ch.push(["".concat(z, "\" needed"), +r.need[z] || 0, need[z] || 0]);
            });
            [['in', 'Decoders in'], ['todo', 'Decoders to do'], ['spare', 'Spare decoders']].forEach(function (_ref8) {
              var _ref9 = _slicedToArray(_ref8, 2),
                k = _ref9[0],
                l = _ref9[1];
              if ((+(r.dec || {})[k] || 0) !== dec[k]) ch.push([l, +(r.dec || {})[k] || 0, dec[k]]);
            });
            if (ch.length) {
              _context22.n = 2;
              break;
            }
            return _context22.a(2);
          case 2:
            $('e-msg').textContent = 'Saving…';
            _context22.p = 3;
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
            _context22.n = 4;
            return db.doc(P('rooms') + '/' + id).set(rd);
          case 4:
            rs = _context22.v;
            $('e-msg') && ($('e-msg').textContent = rs && rs.queued ? QM : 'Saved');
            _i7 = 0, _ch = ch;
          case 5:
            if (!(_i7 < _ch.length)) {
              _context22.n = 7;
              break;
            }
            c = _ch[_i7];
            _context22.n = 6;
            return addLog.apply(void 0, [id].concat(_toConsumableArray(c)));
          case 6:
            _i7++;
            _context22.n = 5;
            break;
          case 7:
            render();
            _context22.n = 9;
            break;
          case 8:
            _context22.p = 8;
            _t40 = _context22.v;
            $('e-msg') && ($('e-msg').textContent = 'Not saved. Check signal and try again.');
          case 9:
            return _context22.a(2);
        }
      }, _callee20, null, [[3, 8]]);
    }));
    function saveRoom(_x33) {
      return _saveRoom.apply(this, arguments);
    }
    return saveRoom;
  }(); // photos
  var upOne = /*#__PURE__*/function () {
    var _upOne = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(f, id, tv, kind) {
      var t, blob, du, dataUrl, key, doc, res, _t41, _t42, _t43, _t44, _t45, _t46, _t47, _t48;
      return _regenerator().w(function (_context23) {
        while (1) switch (_context23.n) {
          case 0:
            t = tv && T.find(function (x) {
              return x.id === tv;
            });
            _context23.n = 1;
            return shrink(f);
          case 1:
            blob = _context23.v;
            du = null;
            dataUrl = function dataUrl() {
              return du || (du = toDataUrl(blob));
            };
            key = pkey();
            doc = {
              room: id,
              tv: tv || '',
              kind: kind || '',
              at: now(),
              iso: new Date().toISOString(),
              by: me
            };
            if (tv) doc.tvl = "".concat(tvName(t), " ").concat(t && t.size ? t.size + '"' : '').replace(/\s+/g, ' ').trim();
            _context23.n = 2;
            return db.doc(P('photos') + '/' + key).photo(doc, blob, dataUrl);
          case 2:
            res = _context23.v;
            _t41 = phs;
            _t42 = key;
            if (!res.queued) {
              _context23.n = 4;
              break;
            }
            _t44 = Object;
            _t45 = _t44.assign;
            _t46 = {};
            _t47 = doc;
            _context23.n = 3;
            return dataUrl();
          case 3:
            _t48 = _context23.v;
            _t43 = _t45.call(_t44, _t46, _t47, {
              url: _t48,
              pending: true
            });
            _context23.n = 5;
            break;
          case 4:
            _t43 = res;
          case 5:
            _t41[_t42] = _t43;
            mark('photos', key, phs[key]);
            addLog(id, (doc.tvl ? doc.tvl + ' ' : '') + (kind ? KD[kind] + ' photo' : 'General shot'), '', '');
            return _context23.a(2, res);
        }
      }, _callee21);
    }));
    function upOne(_x34, _x35, _x36, _x37) {
      return _upOne.apply(this, arguments);
    }
    return upOne;
  }();
  var putPhoto = /*#__PURE__*/function () {
    var _putPhoto = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(f, id, ptv, kind) {
      var rd, res, t, codes, fd, cur0, best, _t49, _t50;
      return _regenerator().w(function (_context24) {
        while (1) switch (_context24.p = _context24.n) {
          case 0:
            if (!(!f || !id || !assets || !db)) {
              _context24.n = 1;
              break;
            }
            return _context24.a(2);
          case 1:
            flash('Saving photo…');
            rd = (kind === 'label' || kind === 'dec') && ptv ? decodeAll(f).catch(function () {
              return [];
            }) : null;
            _context24.p = 2;
            _context24.n = 3;
            return upOne(f, id, ptv, kind);
          case 3:
            res = _context24.v;
            render();
            saved(res, 'Photo saved');
            t = ptv && T.find(function (x) {
              return x.id === ptv;
            });
            if (!(t && rd)) {
              _context24.n = 9;
              break;
            }
            if (kind === 'label') flash('Reading label…');
            _context24.n = 4;
            return rd;
          case 4:
            _t49 = _context24.v;
            if (_t49) {
              _context24.n = 5;
              break;
            }
            _t49 = [];
          case 5:
            codes = _t49.filter(okCode);
            fd = kind === 'label' ? 'ser' : 'dec';
            cur0 = (fd === 'ser' ? t.ser : t.dec) || '';
            if (kind === 'label') labRes[t.id] = {
              codes: codes,
              at: Date.now()
            };
            if (codes.length) {
              _context24.n = 6;
              break;
            }
            if (kind === 'label') {
              render();
              flash('No barcode read. Check by eye.', 1);
            }
            _context24.n = 9;
            break;
          case 6:
            if (cur0) {
              _context24.n = 8;
              break;
            }
            best = codes.find(function (c) {
              return /[A-Z]/i.test(c) && /\d/.test(c);
            }) || codes[0];
            if (kind === 'label') labRes[t.id].filled = best;
            _context24.n = 7;
            return setTV(t.id, fd, best);
          case 7:
            flash((fd === 'ser' ? 'Serial' : 'Decoder S/N') + ' filled: ' + best);
            _context24.n = 9;
            break;
          case 8:
            if (codes.some(function (c) {
              return labHit(cur0, c);
            })) {
              render();
              if (kind === 'label') flash('Label matches');
            } else {
              render();
              flash((kind === 'label' ? 'Label' : 'Photo') + ' reads ' + codes[0] + '. Check the serial.', 1);
            }
          case 9:
            _context24.n = 11;
            break;
          case 10:
            _context24.p = 10;
            _t50 = _context24.v;
            flash('Photo not saved. ' + (_t50 && _t50.message || ''), 1);
          case 11:
            return _context24.a(2);
        }
      }, _callee22, null, [[2, 10]]);
    }));
    function putPhoto(_x38, _x39, _x40, _x41) {
      return _putPhoto.apply(this, arguments);
    }
    return putPhoto;
  }();
  var putShots = /*#__PURE__*/function () {
    var _putShots = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(fs, id) {
      var q, ok, i, res, _t51;
      return _regenerator().w(function (_context25) {
        while (1) switch (_context25.p = _context25.n) {
          case 0:
            if (!(!fs.length || !id || !assets || !db)) {
              _context25.n = 1;
              break;
            }
            return _context25.a(2);
          case 1:
            q = 0, ok = 0;
            i = 0;
          case 2:
            if (!(i < fs.length)) {
              _context25.n = 7;
              break;
            }
            flash("Saving shot ".concat(i + 1, " of ").concat(fs.length, "\u2026"));
            _context25.p = 3;
            _context25.n = 4;
            return upOne(fs[i], id, '', '');
          case 4:
            res = _context25.v;
            ok++;
            if (res.queued) q++;
            render();
            _context25.n = 6;
            break;
          case 5:
            _context25.p = 5;
            _t51 = _context25.v;
          case 6:
            i++;
            _context25.n = 2;
            break;
          case 7:
            flash(ok < fs.length ? "".concat(fs.length - ok, " shot").concat(fs.length - ok > 1 ? 's' : '', " not saved") : q ? QM : ok > 1 ? ok + ' shots saved' : 'Shot saved', ok < fs.length);
          case 8:
            return _context25.a(2);
        }
      }, _callee23, null, [[3, 5]]);
    }));
    function putShots(_x42, _x43) {
      return _putShots.apply(this, arguments);
    }
    return putShots;
  }();
  var removePhoto = /*#__PURE__*/function () {
    var _removePhoto = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24(id, k, back) {
      var reopen, pk, old, i, r, p, photos, _t52, _t53, _t54, _t55;
      return _regenerator().w(function (_context26) {
        while (1) switch (_context26.p = _context26.n) {
          case 0:
            reopen = function reopen() {
              return back === 'room' ? openRoom(id, true) : openEdit(id);
            };
            if (db) {
              _context26.n = 1;
              break;
            }
            return _context26.a(2);
          case 1:
            if (!(k && k[0] === 'c')) {
              _context26.n = 7;
              break;
            }
            pk = k.slice(1), old = phs[pk];
            if (old) {
              _context26.n = 2;
              break;
            }
            return _context26.a(2);
          case 2:
            delete phs[pk];
            delete LOC.photos[pk];
            _context26.p = 3;
            _context26.n = 4;
            return db.doc(P('photos') + '/' + pk).delete();
          case 4:
            addLog(id, (old.tvl ? old.tvl + ' ' : '') + 'Photo removed', '', '');
            _context26.n = 6;
            break;
          case 5:
            _context26.p = 5;
            _t52 = _context26.v;
            phs[pk] = old;
            flash('Not removed.', 1);
          case 6:
            buildRooms();
            return _context26.a(2, reopen());
          case 7:
            i = +String(k).slice(1);
            r = R[id];
            p = r.photos[i];
            if (p) {
              _context26.n = 8;
              break;
            }
            return _context26.a(2);
          case 8:
            photos = r.photos.filter(function (x, j) {
              return j !== i;
            });
            _context26.p = 9;
            _context26.n = 10;
            return db.doc(P('rooms') + '/' + id).set({
              need: r.need,
              dec: r.dec,
              note: r.note || '',
              ready: r.ready,
              photos: photos,
              at: new Date().toISOString(),
              by: me
            });
          case 10:
            ov[id] = _objectSpread(_objectSpread({}, ov[id] || {}), {}, {
              photos: photos
            });
            _context26.n = 11;
            return addLog(id, 'Photo removed', '', "".concat(photos.length, " photos"));
          case 11:
            _context26.p = 11;
            _t53 = assets;
            if (!_t53) {
              _context26.n = 12;
              break;
            }
            _context26.n = 12;
            return assets.delete(p.id);
          case 12:
            _context26.n = 14;
            break;
          case 13:
            _context26.p = 13;
            _t54 = _context26.v;
          case 14:
            buildRooms();
            reopen();
            _context26.n = 16;
            break;
          case 15:
            _context26.p = 15;
            _t55 = _context26.v;
            $('e-msg').textContent = 'Not removed.';
          case 16:
            return _context26.a(2);
        }
      }, _callee24, null, [[11, 13], [9, 15], [3, 5]]);
    }));
    function removePhoto(_x44, _x45, _x46) {
      return _removePhoto.apply(this, arguments);
    }
    return removePhoto;
  }();
  var shrink = /*#__PURE__*/function () {
    var _shrink = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25(f) {
      var img, sc, c, u, bs, a, _i8, _t56;
      return _regenerator().w(function (_context27) {
        while (1) switch (_context27.p = _context27.n) {
          case 0:
            _context27.p = 0;
            _context27.n = 1;
            return Promise.race([loadImg(f), new Promise(function (ok, no) {
              return setTimeout(no, window.QTCSHRINKMS || 10000);
            })]);
          case 1:
            img = _context27.v;
            sc = Math.min(1, 1280 / Math.max(img.width, img.height));
            c = document.createElement('canvas');
            c.width = Math.round(img.width * sc);
            c.height = Math.round(img.height * sc);
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            if (!c.toBlob) {
              _context27.n = 3;
              break;
            }
            _context27.n = 2;
            return new Promise(function (ok, no) {
              return c.toBlob(function (b) {
                return b ? ok(b) : no();
              }, 'image/jpeg', .72);
            });
          case 2:
            return _context27.a(2, _context27.v);
          case 3:
            u = c.toDataURL('image/jpeg', .72), bs = atob(u.split(',')[1]), a = new Uint8Array(bs.length);
            for (_i8 = 0; _i8 < bs.length; _i8++) a[_i8] = bs.charCodeAt(_i8);
            return _context27.a(2, new Blob([a], {
              type: 'image/jpeg'
            }));
          case 4:
            _context27.p = 4;
            _t56 = _context27.v;
            return _context27.a(2, f);
        }
      }, _callee25, null, [[0, 4]]);
    }));
    function shrink(_x47) {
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
    var _readCode = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26(inp, out, msg, after) {
      var f, txt, _t57;
      return _regenerator().w(function (_context28) {
        while (1) switch (_context28.p = _context28.n) {
          case 0:
            f = inp.files[0];
            inp.value = '';
            if (f) {
              _context28.n = 1;
              break;
            }
            return _context28.a(2);
          case 1:
            $(msg).textContent = 'Reading barcode…';
            _context28.p = 2;
            _context28.n = 3;
            return decode(f);
          case 3:
            txt = _context28.v;
            $(out).value = txt;
            $(msg).textContent = 'Read ' + txt;
            after && after();
            _context28.n = 5;
            break;
          case 4:
            _context28.p = 4;
            _t57 = _context28.v;
            $(msg).textContent = 'No barcode found. Get closer, fill the frame, or type it.';
          case 5:
            return _context28.a(2);
        }
      }, _callee26, null, [[2, 4]]);
    }));
    function readCode(_x48, _x49, _x50, _x51) {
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
    var _decode = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(f) {
      var img, bd, r, Z, hints, rd, _i9, _arr, max, _i0, _arr2, rot, c, sc, w, h, x, bm, _t58, _t59;
      return _regenerator().w(function (_context29) {
        while (1) switch (_context29.p = _context29.n) {
          case 0:
            _context29.n = 1;
            return loadImg(f);
          case 1:
            img = _context29.v;
            if (!('BarcodeDetector' in window)) {
              _context29.n = 6;
              break;
            }
            _context29.p = 2;
            bd = new BarcodeDetector();
            _context29.n = 3;
            return bd.detect(img);
          case 3:
            r = _context29.v;
            if (!r[0]) {
              _context29.n = 4;
              break;
            }
            return _context29.a(2, r[0].rawValue.trim());
          case 4:
            _context29.n = 6;
            break;
          case 5:
            _context29.p = 5;
            _t58 = _context29.v;
          case 6:
            if (window.ZXing) {
              _context29.n = 7;
              break;
            }
            throw 0;
          case 7:
            Z = window.ZXing;
            hints = new Map();
            hints.set(Z.DecodeHintType.TRY_HARDER, true);
            rd = new Z.MultiFormatReader();
            rd.setHints(hints);
            _i9 = 0, _arr = [1600, 1000, 2400];
          case 8:
            if (!(_i9 < _arr.length)) {
              _context29.n = 14;
              break;
            }
            max = _arr[_i9];
            _i0 = 0, _arr2 = [0, 90];
          case 9:
            if (!(_i0 < _arr2.length)) {
              _context29.n = 13;
              break;
            }
            rot = _arr2[_i0];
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
            _context29.p = 10;
            bm = new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(c)));
            return _context29.a(2, rd.decode(bm).getText().trim());
          case 11:
            _context29.p = 11;
            _t59 = _context29.v;
            _context29.n = 12;
            return new Promise(function (r) {
              return setTimeout(r, 0);
            });
          case 12:
            _i0++;
            _context29.n = 9;
            break;
          case 13:
            _i9++;
            _context29.n = 8;
            break;
          case 14:
            throw 0;
          case 15:
            return _context29.a(2);
        }
      }, _callee27, null, [[10, 11], [2, 5]]);
    }));
    function decode(_x52) {
      return _decode.apply(this, arguments);
    }
    return decode;
  }();
  var decodeAll = /*#__PURE__*/function () {
    var _decodeAll = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28(f) {
      var img, out, add, r, Z, hints, rd, tryC, W, H, tall, _i1, _arr3, max, _i10, _arr4, rot, _i11, f0, f1, _t60;
      return _regenerator().w(function (_context30) {
        while (1) switch (_context30.p = _context30.n) {
          case 0:
            _context30.n = 1;
            return loadImg(f);
          case 1:
            img = _context30.v;
            out = [];
            add = function add(t) {
              t = String(t || '').trim();
              if (t && out.indexOf(t) < 0) out.push(t);
            };
            if (!('BarcodeDetector' in window)) {
              _context30.n = 6;
              break;
            }
            _context30.p = 2;
            _context30.n = 3;
            return new BarcodeDetector().detect(img);
          case 3:
            r = _context30.v;
            r.forEach(function (x) {
              return add(x.rawValue);
            });
            _context30.n = 5;
            break;
          case 4:
            _context30.p = 4;
            _t60 = _context30.v;
          case 5:
            if (!out.length) {
              _context30.n = 6;
              break;
            }
            return _context30.a(2, out);
          case 6:
            if (window.ZXing) {
              _context30.n = 7;
              break;
            }
            return _context30.a(2, out);
          case 7:
            Z = window.ZXing;
            hints = new Map();
            hints.set(Z.DecodeHintType.TRY_HARDER, true);
            rd = new Z.MultiFormatReader();
            rd.setHints(hints);
            tryC = function tryC(sx, sy, sw, sh, max, rot) {
              var c = document.createElement('canvas');
              var sc = Math.min(1, max / Math.max(sw, sh));
              var w = Math.round(sw * sc),
                h = Math.round(sh * sc);
              c.width = rot ? h : w;
              c.height = rot ? w : h;
              var x = c.getContext('2d');
              if (rot) {
                x.translate(h, 0);
                x.rotate(Math.PI / 2);
              }
              x.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
              try {
                add(rd.decode(new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(c)))).getText());
              } catch (e) {}
            };
            W = img.width, H = img.height, tall = H >= W;
            _i1 = 0, _arr3 = [1600, 1000];
          case 8:
            if (!(_i1 < _arr3.length)) {
              _context30.n = 11;
              break;
            }
            max = _arr3[_i1];
            for (_i10 = 0, _arr4 = [0, 90]; _i10 < _arr4.length; _i10++) {
              rot = _arr4[_i10];
              tryC(0, 0, W, H, max, rot);
            }
            if (!out.length) {
              _context30.n = 9;
              break;
            }
            return _context30.a(3, 11);
          case 9:
            _context30.n = 10;
            return new Promise(function (r) {
              return setTimeout(r, 0);
            });
          case 10:
            _i1++;
            _context30.n = 8;
            break;
          case 11:
            _i11 = 0;
          case 12:
            if (!(_i11 < 5)) {
              _context30.n = 14;
              break;
            }
            f0 = _i11 / 6, f1 = f0 + 1 / 3;
            if (tall) tryC(0, H * f0, W, H / 3, 1600, 0);else tryC(W * f0, 0, W / 3, H, 1600, 90);
            _context30.n = 13;
            return new Promise(function (r) {
              return setTimeout(r, 0);
            });
          case 13:
            _i11++;
            _context30.n = 12;
            break;
          case 14:
            return _context30.a(2, out);
        }
      }, _callee28, null, [[2, 4]]);
    }));
    function decodeAll(_x53) {
      return _decodeAll.apply(this, arguments);
    }
    return decodeAll;
  }();
  var delScan = /*#__PURE__*/function () {
    var _delScan = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30(id) {
      var s, _t62, _t63;
      return _regenerator().w(function (_context32) {
        while (1) switch (_context32.p = _context32.n) {
          case 0:
            if (db) {
              _context32.n = 1;
              break;
            }
            return _context32.a(2);
          case 1:
            s = scans[id];
            _context32.p = 2;
            _context32.n = 3;
            return db.doc(P('scans') + '/' + id).delete();
          case 3:
            delete scans[id];
            _t62 = s;
            if (!_t62) {
              _context32.n = 4;
              break;
            }
            _context32.n = 4;
            return addLog(s.room, "".concat(s.serial, " check-in undone"), rn(s.room), '');
          case 4:
            render();
            _context32.n = 6;
            break;
          case 5:
            _context32.p = 5;
            _t63 = _context32.v;
          case 6:
            return _context32.a(2);
        }
      }, _callee30, null, [[2, 5]]);
    }));
    function delScan(_x54) {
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
  var verCheck = function verCheck() {
    if (Date.now() - vChk < 60000) return;
    vChk = Date.now();
    try {
      fetch('version.txt?' + Date.now(), {
        cache: 'no-store'
      }).then(function (r) {
        return r.ok ? r.text() : '';
      }).then(function (v) {
        v = String(v || '').trim();
        if (!v || v === APPV || qn) return;
        var tried = '';
        try {
          tried = sessionStorage.getItem('qtcv') || '';
        } catch (e) {}
        if (tried === v) return;
        try {
          sessionStorage.setItem('qtcv', v);
        } catch (e) {}
        location.replace(location.pathname + '?nc=' + v);
      }).catch(function () {});
    } catch (e) {}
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
      gotT = true;
      render();
    }, fail));
    subs.push(db.collection(P('rooms')).onSnapshot(function (s) {
      var o = {};
      s.docs.forEach(function (d) {
        o[d.id] = d.data();
      });
      ov = keep('rooms', o);
      gotR = true;
      render();
    }, fail));
    subs.push(db.collection(P('photos')).onSnapshot(function (s) {
      var o = {};
      s.docs.forEach(function (d) {
        o[d.id] = d.data();
      });
      phs = keep('photos', o);
      render();
    }, function () {}));
    subs.push(db.collection(P('acc')).onSnapshot(function (s) {
      var o = {};
      s.docs.forEach(function (d) {
        o[d.id] = d.data();
      });
      accs = keep('acc', o);
      render();
    }, function () {}));
    subs.push(db.collection(P('merge')).onSnapshot(function (s) {
      var o = {};
      s.docs.forEach(function (d) {
        o[d.id] = d.data();
      });
      mrg = keep('merge', o);
      render();
    }, function () {}));
    subs.push(db.collection(P('stock')).onSnapshot(function (s) {
      var o = {};
      s.docs.forEach(function (d) {
        o[d.id] = d.data();
      });
      stk = keep('stock', o);
      render();
    }, function () {}));
    subs.push(db.collection(P('comments')).onSnapshot(function (s) {
      var o = {};
      s.docs.forEach(function (d) {
        o[d.id] = d.data();
      });
      cms = keep('comments', o);
      render();
    }, function () {}));
    subs.push(db.collection(P('log')).orderBy('at', 'desc').limit(3000).onSnapshot(function (s) {
      logs = s.docs.map(function (d) {
        return d.data();
      });
      drawLog();
    }, function () {}));
  };
  var startDb = /*#__PURE__*/function () {
    var _startDb = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33() {
      return _regenerator().w(function (_context35) {
        while (1) switch (_context35.n) {
          case 0:
            db = window.QTCDB ? window.QTCDB() : null;
            if (db) {
              _context35.n = 1;
              break;
            }
            render();
            return _context35.a(2);
          case 1:
            assets = window.QTCUP || null;
            db.onQueue && db.onQueue(function (n) {
              if (n !== qn) {
                var was = qn;
                qn = n;
                render();
                if (was && !n) flash('All changes sent');
              }
            });
            db.collection('years').onSnapshot(function (s) {
              years = _toConsumableArray(new Set(['2027'].concat(_toConsumableArray(s.docs.map(function (d) {
                return d.id;
              })))));
              drawYears();
            }, function () {});
            subscribe();
            render();
          case 2:
            return _context35.a(2);
        }
      }, _callee33);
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
      $('lg-go').onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34() {
        var n, p, _t66;
        return _regenerator().w(function (_context36) {
          while (1) switch (_context36.p = _context36.n) {
            case 0:
              n = $('lg-name').value.trim(), p = $('lg-pass').value.trim();
              if (!(!n || !p)) {
                _context36.n = 1;
                break;
              }
              $('lg-msg').textContent = 'Add your name and the passcode';
              return _context36.a(2);
            case 1:
              $('lg-msg').textContent = 'Checking…';
              window.QTCPASS = p;
              _context36.p = 2;
              if (!window.QTCCHECK) {
                _context36.n = 3;
                break;
              }
              _context36.n = 3;
              return window.QTCCHECK(p);
            case 3:
              _context36.n = 5;
              break;
            case 4:
              _context36.p = 4;
              _t66 = _context36.v;
              $('lg-msg').textContent = 'Wrong passcode';
              return _context36.a(2);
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
              return _context36.a(2);
          }
        }, _callee34, null, [[2, 4]]);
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
  var SZ = ['75', '65', '55', '50', '43', '32', '24'];
  var LOC = {
    tvs: {},
    rooms: {},
    comments: {},
    photos: {},
    stock: {},
    acc: {},
    merge: {}
  };
  var accs = {},
    mrg = {},
    mrgAsk = null;
  var gotT = false,
    gotR = false,
    rdyBusy = {};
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
    phs = {},
    qn = 0,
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
  }, {
    n: 'Door 1',
    r: 'pra-doors',
    door: 1,
    x: 54.5,
    y: 38.0,
    w: 3.4,
    h: 4.6
  }, {
    n: 'Door 2',
    r: 'pra-doors',
    door: 2,
    x: 50.4,
    y: 45.0,
    w: 3.4,
    h: 4.6
  }, {
    n: 'Door 3',
    r: 'pra-doors',
    door: 3,
    x: 50.4,
    y: 55.0,
    w: 3.4,
    h: 4.6
  }, {
    n: 'Door 4',
    r: 'pra-doors',
    door: 4,
    x: 54.5,
    y: 62.1,
    w: 3.4,
    h: 4.6
  }, {
    n: 'Door 5',
    r: 'pra-doors',
    door: 5,
    x: 60.7,
    y: 62.1,
    w: 3.4,
    h: 4.6
  }, {
    n: 'Door 6',
    r: 'pra-doors',
    door: 6,
    x: 64.8,
    y: 55.0,
    w: 3.4,
    h: 4.6
  }, {
    n: 'Door 7',
    r: 'pra-doors',
    door: 7,
    x: 64.8,
    y: 45.0,
    w: 3.4,
    h: 4.6
  }, {
    n: 'Door 8',
    r: 'pra-doors',
    door: 8,
    x: 60.7,
    y: 38.0,
    w: 3.4,
    h: 4.6
  }];
  var CK = function CK(t, f, l, a) {
    return "<label class=\"ck2".concat(t[f] ? ' on' : '', "\" title=\"").concat(a || l, "\"><input type=\"checkbox\" aria-label=\"").concat(a || l, "\" data-tk=\"").concat(esc(t.id), "\" data-f=\"").concat(f, "\" ").concat(t[f] ? 'checked' : '', " ").concat(t.flags.includes('perm') && (f === 'inst' || f === 'del') ? 'disabled' : '', "> ").concat(l, "</label>");
  };
  var FL = {
    dup: ['Duplicate', 'bad'],
    notv: ['No TV', 'bad'],
    box: ['Box serial differs', ''],
    unassigned: ['No room', ''],
    twin: ['Duplicate', 'bad'],
    guess: ['Room match is a guess', 'g'],
    perm: ['Installed in Venue', 'ok'],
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
  var SF = '';
  var hasDup = function hasDup(r) {
    return T.some(function (t) {
      return t.room === r.id && (t.flags.includes('dup') || t.flags.includes('twin'));
    });
  };
  var sfOk = function sfOk(r) {
    if (!SF) return true;
    if (!r) return false;
    if (SF === 'dup') return hasDup(r);
    var s = roomStat(r);
    if (SF === 'iss') return s.iss;
    if (SF === 'del') return s.dl < s.need;
    if (SF === 'inst') return s.ok < s.need;
    if (SF === 'dec') return s.dok < s.dn;
    return s.st === SF;
  };
  var sum = function sum(o) {
    return Object.values(o || {}).reduce(function (a, b) {
      return a + (+b || 0);
    }, 0);
  };
  var COLL = ['unassigned', 'spare'];
  var isFound = function isFound(id) {
    return !!(stk[id] && stk[id].found);
  };
  var ACCF = ['remote', 'feet', 'bracket'];
  var KD = {
    inst: 'Installed',
    label: 'Serial label',
    dec: 'Decoder'
  };
  var dupOpen = null;
  var TABN = {
    24: 'FFalcon TV 24"',
    32: "TCL TV 32\u201D",
    43: "TCL TV 43\u201D",
    50: 'TCL TV 50"',
    55: "TCL TV 55\u201D",
    65: "TV 65\u201D",
    75: "TCL TV 75\u201D"
  };
  var stk = {},
    tvc = {};
  try {
    tvc = JSON.parse(localStorage.getItem('qtc-tvc') || '{}') || {};
  } catch (e) {
    tvc = {};
  }
  var doorOf = function doorOf(t) {
    var m = /^door\s*(\d+)/i.exec(t && t.spot || '');
    return m ? 'PRA Door ' + m[1] : '';
  };
  var tvName = function tvName(t) {
    return doorOf(t) || (t && t.no ? 'TV ' + t.no : '');
  };
  var tvDone = function tvDone(t) {
    return !!(t.del && t.inst && t.ddel && t.dinst && t.ahd);
  };
  var tvN = function tvN(t) {
    return ['del', 'inst', 'ddel', 'dinst', 'ahd'].filter(function (f) {
      return t[f];
    }).length;
  };
  var prog = function prog(t) {
    var n = tvN(t);
    return n === 5 ? '<span class="tvok" title="Complete" aria-label="Complete"></span>' : "<span class=\"prog".concat(n ? ' part' : '', "\" aria-label=\"").concat(n, " of 5 ticks\">").concat(n, "/5</span>");
  };
  var tvIsOpen = function tvIsOpen(t, room) {
    return t.id in tvc ? !!tvc[t.id] : !COLL.includes(room) && !tvDone(t);
  };
  var nser = function nser(x) {
    return String(x || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  };
  var tvLbl = function tvLbl(t) {
    return "".concat(tvName(t) || 'TV').concat(t.row ? ' (row ' + t.row + ')' : '');
  };
  var KS = {
    inst: 'Installed',
    label: 'Label',
    dec: 'Decoder'
  };
  var CAM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l2-2h6l2 2h3v12H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  var cmLines = function cmLines(t) {
    return String(t.cmt || '').split(/\r?\n/).map(function (x) {
      return x.trim();
    }).filter(Boolean);
  };
  var isIss = function isIss(x) {
    return /^issue\s*:/i.test(x);
  };
  var issTx = function issTx(x) {
    return x.replace(/^issue\s*:\s*/i, '');
  };
  var issuesOf = function issuesOf(t) {
    return cmLines(t).filter(isIss);
  };
  var labHit = function labHit(a, c) {
    return hit(a, c) || hit(c, a) || norm(a).length >= 6 && norm(c).indexOf(norm(a)) >= 0;
  };
  var purl = function purl(p) {
    return p.url && (/^https:\/\//.test(p.url) || /^data:image\/jpeg;base64,/.test(p.url)) ? p.url : '';
  };
  var X = '<button class="x" data-close aria-label="Close">×</button>';
  var noteLines = function noteLines(r) {
    return String(r.note || '').split(/\r?\n/).map(function (x) {
      return x.trim();
    }).filter(Boolean);
  };
  var appLine = function appLine(x) {
    return /\([^()]+, \d{1,2} [A-Z][a-z]{2}\)$/.test(x);
  };
  $('veil').addEventListener('change', function (e) {
    var c = e.target.closest('[data-tk]');
    if (c) {
      if (c.dataset.f === 'aremote' || c.dataset.f === 'ahdmi') return setAcc(c.dataset.tk, c.dataset.f === 'aremote' ? 'remote' : 'hdmi', c.checked, c);
      return setTV(c.dataset.tk, c.dataset.f, c.checked, c);
    }
    var rc = e.target.closest('[data-rdone]');
    if (rc) {
      var r = R[rc.dataset.rdone];
      if (r) setRoom(r.id, {
        ready: rc.checked
      }, 'Complete', r.ready ? 'Yes' : 'No', rc.checked ? 'Yes' : 'No');
    }
  });
  var QM = 'Saved on this phone. It sends when signal is back.';
  var saved = function saved(rs, m) {
    return flash(rs && rs.queued ? QM : m);
  };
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
      if (!rm.classList.contains('sure')) {
        document.querySelectorAll('.rm.sure').forEach(function (x) {
          x.classList.remove('sure');
          x.textContent = '×';
        });
        rm.classList.add('sure');
        rm.textContent = 'Delete?';
        return;
      }
      var bk = rm.dataset.back;
      return removePhoto(bk === 'room' ? cur : editing, rm.dataset.phrm, bk);
    }
    var ph = e.target.closest('[data-ph]');
    if (ph) return openPhoto(cur, ph.dataset.ph);
    var ed = e.target.closest('[data-edit]');
    if (ed) return openEdit(ed.dataset.edit);
    var ap = e.target.closest('[data-addph]');
    if (ap) {
      photoRoom = ap.dataset.addph;
      photoTv = ap.dataset.phtv || '';
      photoKind = ap.dataset.kind || '';
      return $('p-file').click();
    }
    var gn = e.target.closest('[data-gen]');
    if (gn) {
      photoRoom = gn.dataset.gen;
      photoTv = '';
      photoKind = '';
      return $('g-file').click();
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
      var _t24 = T.find(function (t) {
        return t.id === ta.dataset.tvadd;
      });
      if (!_t24) return;
      tx.value = '';
      tx.blur();
      var d = new Date();
      var ib = (ta.closest('.cmbox') || ta.parentNode).querySelector('[data-ctiss]');
      var iss = !!(ib && ib.classList.contains('on'));
      return setTV(_t24.id, 'cmt', cmLines(_t24).concat("".concat(iss ? 'ISSUE: ' : '').concat(v, " (").concat(me, ", ").concat(d.getDate(), " ").concat(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()], ")")).join('\n'));
    }
    var mtb = e.target.closest('[data-mt]');
    if (mtb) {
      var _t25 = T.find(function (x) {
        return x.id === mtb.dataset.mk;
      });
      if (_t25) {
        var on = !!(_t25.acc || {})[mtb.dataset.mt];
        setAcc(_t25.id, 'mount', on ? '' : mtb.dataset.mt);
      }
      return;
    }
    var ctb = e.target.closest('[data-cty]');
    if (ctb) {
      var bx = ctb.closest('.cmbox');
      var _on = ctb.dataset.cty === 'iss';
      bx.querySelectorAll('[data-cty]').forEach(function (b) {
        var me = b === ctb;
        b.classList.toggle('on', me);
        b.setAttribute('aria-pressed', me ? 'true' : 'false');
      });
      bx.classList.toggle('iss', _on);
      var _tx = bx.querySelector('textarea');
      if (_tx) {
        _tx.placeholder = _on ? 'Describe the issue' : _tx.dataset.ph || 'Comment';
        _tx.focus();
      }
      return;
    }
    var mb = e.target.closest('[data-mrg]');
    if (mb) {
      var _mb$dataset$mrg$split = mb.dataset.mrg.split('|'),
        _mb$dataset$mrg$split2 = _slicedToArray(_mb$dataset$mrg$split, 2),
        a = _mb$dataset$mrg$split2[0],
        b = _mb$dataset$mrg$split2[1];
      mrgAsk = {
        a: a,
        b: b
      };
      return openRoom(cur, true);
    }
    var mo = e.target.closest('[data-mrgopt]');
    if (mo && mrgAsk) {
      var _mo$dataset$mrgopt$sp = mo.dataset.mrgopt.split('|'),
        _mo$dataset$mrgopt$sp2 = _slicedToArray(_mo$dataset$mrgopt$sp, 2),
        f = _mo$dataset$mrgopt$sp2[0],
        _v = _mo$dataset$mrgopt$sp2[1];
      mrgAsk[f] = _v;
      return openRoom(cur, true);
    }
    if (e.target.closest('[data-mrgswap]') && mrgAsk) {
      var p = mrgPlan();
      if (p) mrgAsk.keep = p.g.id;
      return openRoom(cur, true);
    }
    if (e.target.closest('[data-mrgno]')) {
      mrgAsk = null;
      return openRoom(cur, true);
    }
    if (e.target.closest('[data-mrggo]') && mrgAsk) {
      doMerge();
      return;
    }
    var dg = e.target.closest('[data-dupgo]');
    if (dg) {
      var g = dg.dataset.dupgo;
      tvc[g] = 1;
      dupOpen = null;
      try {
        localStorage.setItem('qtc-tvc', JSON.stringify(tvc));
      } catch (x) {}
      openRoom(cur, true);
      setTimeout(function () {
        var f = document.querySelector('[data-ser="' + g + '"]');
        if (f) {
          f.scrollIntoView && f.scrollIntoView({
            block: 'center'
          });
          f.focus();
          f.select && f.select();
        }
      }, 60);
      return;
    }
    var du = e.target.closest('[data-dup]');
    if (du) {
      var k = du.dataset.dup;
      var tt = T.find(function (x) {
        return x.id === k;
      });
      if (tt && !tvIsOpen(tt, cur)) {
        tvc[k] = 1;
        try {
          localStorage.setItem('qtc-tvc', JSON.stringify(tvc));
        } catch (x) {}
        dupOpen = k;
      } else dupOpen = dupOpen === k ? null : k;
      return openRoom(cur, true);
    }
    var to = e.target.closest('[data-tvopen]');
    if (to) {
      tvToggle(to.dataset.tvopen);
      return openRoom(cur, true);
    }
    var ra = e.target.closest('[data-rnadd]');
    if (ra) {
      var _tx2 = $('rn-txt');
      var _v2 = (_tx2.value || '').trim().replace(/\s*\n\s*/g, ' ');
      if (!_v2) return;
      var _r = R[ra.dataset.rnadd];
      var _d = new Date();
      var rib = (ra.closest('.cmbox') || ra.parentNode).querySelector('[data-ctiss]');
      var line = "".concat(rib && rib.classList.contains('on') ? 'ISSUE: ' : '').concat(_v2, " (").concat(me, ", ").concat(_d.getDate(), " ").concat(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][_d.getMonth()], ")");
      _tx2.value = '';
      _tx2.blur();
      return setRoom(_r.id, {
        note: noteLines(_r).concat(line).join('\n')
      }, line.indexOf('ISSUE: ') === 0 ? 'Room issue added' : 'Note added', '', _v2.slice(0, 120));
    }
    var cf = e.target.closest('[data-rndone],[data-tvdone]');
    if (cf && !cf.classList.contains('sure')) {
      document.querySelectorAll('.cm .sure').forEach(function (x) {
        x.classList.remove('sure');
        x.textContent = x.dataset.lb;
      });
      cf.dataset.lb = cf.textContent;
      cf.classList.add('sure');
      cf.textContent = cf.dataset.lb === 'Resolved' ? 'Resolve?' : 'Clear?';
      return;
    }
    var rd = e.target.closest('[data-rndone]');
    if (rd) {
      var _r2 = R[rd.dataset.rndone];
      var L = noteLines(_r2);
      var x = L[+rd.dataset.i] || '';
      var ix = isIss(x);
      return setRoom(_r2.id, {
        note: L.filter(function (y, i) {
          return i !== +rd.dataset.i;
        }).join('\n')
      }, ix ? 'Room issue resolved' : 'Note done', (ix ? issTx(x) : x).slice(0, 80), ix ? 'Resolved' : '');
    }
    var td = e.target.closest('[data-tvdone]');
    if (td) {
      var _t26 = T.find(function (t) {
        return t.id === td.dataset.tvdone;
      });
      if (!_t26) return;
      var ln = cmLines(_t26)[+td.dataset.i] || '';
      if (isIss(ln)) addLog(_t26.room, "".concat(tvName(_t26), " ").concat(_t26.size ? _t26.size + '"' : '', " issue resolved").replace(/\s+/g, ' ').trim(), issTx(ln).slice(0, 120), 'Resolved');
      return setTV(_t26.id, 'cmt', cmLines(_t26).filter(function (x, i) {
        return i !== +td.dataset.i;
      }).join('\n'));
    }
    var lu = e.target.closest('[data-labuse]');
    if (lu) {
      var _t27 = T.find(function (x) {
        return x.id === lu.dataset.labuse;
      });
      if (_t27) {
        labRes[_t27.id].filled = lu.dataset.code;
        return setTV(_t27.id, 'ser', lu.dataset.code);
      }
    }
    var ca = e.target.closest('[data-cmadd]');
    if (ca) return addCm(ca.dataset.cmadd, ca.dataset.tv || '', ca);
    var cd = e.target.closest('[data-cmdone]');
    if (cd) return doneCm(cd.dataset.cmdone);
    var dl = e.target.closest('[data-del]');
    if (dl) return delScan(dl.dataset.del);
  });
  document.addEventListener('click', function (e) {
    var sfb = e.target.closest('#stats [data-sf]');
    if (sfb) {
      var k = sfb.dataset.sf;
      SF = SF === k || !k ? '' : k;
      render();
      return;
    }
    var fd = e.target.closest('#roomlist [data-found]');
    if (fd) return setFound(fd.dataset.found);
    var r = e.target.closest('#roomlist [data-r],#issuelist [data-r],#loglist [data-r],#leftlist [data-r],#stocklist [data-r]');
    if (r) openRoom(r.dataset.r);
  });
  document.querySelectorAll('nav button').forEach(function (b) {
    return b.onclick = function () {
      setView(b.dataset.v);
      if ($('q').value) mapFind(true);
    };
  });
  $('mhits').addEventListener('click', function (e) {
    var g = e.target.closest('[data-mgo]');
    if (!g) return;
    var _g$dataset$mgo$split = g.dataset.mgo.split('|'),
      _g$dataset$mgo$split2 = _slicedToArray(_g$dataset$mgo$split, 2),
      w = _g$dataset$mgo$split2[0],
      id = _g$dataset$mgo$split2[1];
    if (!w) return openRoom(id);
    setView(w);
    mapFind(false, id);
  });
  document.querySelectorAll('[data-z]').forEach(function (b) {
    return b.onclick = function () {
      var k = b.closest('.view').id.slice(2);
      zoom[k] = Math.max(1, Math.min(4, zoom[k] + +b.dataset.z));
      $('m-' + k).style.width = zoom[k] * 100 + '%';
    };
  });
  $('q').addEventListener('input', function () {
    drawRooms();
    mapFind(true);
  });
  // what's left
  var AO = ['Level 1', 'Level 2', 'Level 3', 'Podium', 'Front Entry', 'Grass Easement', 'Clay Courts', 'Venue Car Park', 'Event'];
  var aRank = function aRank(a) {
    var i = AO.indexOf(a);
    return i < 0 ? 99 : i;
  };
  var SKIP = 'Not in install list';
  var jsp = null;
  var pt = function pt(x) {
    return String(x !== null && x !== void 0 ? x : '').replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d\u2033]/g, '"').replace(/[\u2013\u2014]/g, '-').replace(/\u00d7/g, 'x').replace(/[^\x20-\x7e\xa0-\xff]/g, '');
  };
  var yn = function yn(v) {
    return v ? 'Yes' : 'No';
  };
  var b64 = function b64(buf) {
    var s = '';
    var a = new Uint8Array(buf);
    for (var i = 0; i < a.length; i += 8192) s += String.fromCharCode.apply(null, a.subarray(i, i + 8192));
    return btoa(s);
  };
  $('report').onclick = makeReport;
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
  $('copylog').onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19() {
    var L, _t39;
    return _regenerator().w(function (_context21) {
      while (1) switch (_context21.p = _context21.n) {
        case 0:
          L = ['Time\tWho\tRoom\tChange\tFrom\tTo'].concat(_toConsumableArray(logs.map(function (l) {
            return [fmt(l.at), l.by || '', rn(l.room), l.what, l.from, l.to].join('\t');
          })));
          _context21.p = 1;
          _context21.n = 2;
          return navigator.clipboard.writeText(L.join('\n'));
        case 2:
          $('logmsg').textContent = "Copied ".concat(L.length - 1, " changes");
          _context21.n = 4;
          break;
        case 3:
          _context21.p = 3;
          _t39 = _context21.v;
          $('logmsg').textContent = 'Copy blocked here';
        case 4:
          return _context21.a(2);
      }
    }, _callee19, null, [[1, 3]]);
  }));
  var photoRoom = null,
    photoTv = '',
    photoKind = '';
  var labRes = {};
  var toDataUrl = function toDataUrl(b) {
    return new Promise(function (ok, no) {
      var fr = new FileReader();
      fr.onload = function () {
        return ok(fr.result);
      };
      fr.onerror = no;
      fr.readAsDataURL(b);
    });
  };
  var pkey = function pkey() {
    return new Date().toISOString().replace(/[^0-9]/g, '') + Math.random().toString(36).slice(2, 6);
  };
  var okCode = function okCode(c) {
    return c && c.length >= 5 && c.length <= 40 && !/^\d{8,14}$/.test(c);
  };
  $('p-file').onchange = function (e) {
    var f = e.target.files[0];
    e.target.value = '';
    putPhoto(f, photoRoom, photoTv, photoKind);
  };
  $('g-file').onchange = function (e) {
    var fs = [].slice.call(e.target.files || []);
    e.target.value = '';
    putShots(fs, photoRoom);
  };
  (function () {
    var tgt = function tgt(e) {
      return e.target && e.target.closest && e.target.closest('[data-addph],[data-gen]');
    };
    var imgs = function imgs(e) {
      return [].slice.call(e.dataTransfer && e.dataTransfer.files || []).filter(function (f) {
        return /^image\//.test(f.type);
      });
    };
    document.addEventListener('dragover', function (e) {
      var t = tgt(e);
      document.querySelectorAll('.drop').forEach(function (x) {
        if (x !== t) x.classList.remove('drop');
      });
      if (t) {
        e.preventDefault();
        t.classList.add('drop');
      } else if (e.dataTransfer && [].indexOf.call(e.dataTransfer.types || [], 'Files') >= 0) e.preventDefault();
    });
    document.addEventListener('dragleave', function (e) {
      var t = tgt(e);
      if (t) t.classList.remove('drop');
    });
    document.addEventListener('drop', function (e) {
      var t = tgt(e);
      if (e.dataTransfer && [].indexOf.call(e.dataTransfer.types || [], 'Files') >= 0) e.preventDefault();
      if (!t) return;
      t.classList.remove('drop');
      var fs = imgs(e);
      if (!fs.length) return flash('Drop a photo file', 1);
      if (t.dataset.gen) return putShots(fs, t.dataset.gen);
      putPhoto(fs[0], t.dataset.addph, t.dataset.phtv || '', t.dataset.kind || '');
    });
  })();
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
  $('s-save').onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29() {
    var serial, id, doc, old, t, key, d2, f, _i12, _f, _f$_i, k, l, fn, _t61;
    return _regenerator().w(function (_context31) {
      while (1) switch (_context31.p = _context31.n) {
        case 0:
          serial = $('s-ser').value.trim();
          if (serial) {
            _context31.n = 1;
            break;
          }
          $('s-res').textContent = 'Add a serial first';
          return _context31.a(2);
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
            _context31.n = 2;
            break;
          }
          $('s-res').textContent = 'Saving needs you signed in.';
          return _context31.a(2);
        case 2:
          old = scans[id];
          t = !old && D.tvs.find(function (t) {
            return hit(t.serial, serial) || hit(t.box, serial);
          });
          $('s-res').textContent = 'Saving…';
          _context31.p = 3;
          _context31.n = 4;
          return db.doc(P('scans') + '/' + id).set(doc);
        case 4:
          scans[id] = doc;
          if (old) {
            _context31.n = 8;
            break;
          }
          _context31.n = 5;
          return addLog(doc.room, "".concat(doc.size ? doc.size + '" ' : '').concat(serial, " scanned"), t ? rn(t.room) : 'New', rn(doc.room) + (doc.spot ? ' · ' + doc.spot : ''));
        case 5:
          key = t ? t.id : 'scan-' + id;
          if ((tst[key] || {}).del) {
            _context31.n = 7;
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
          _context31.n = 6;
          return db.doc(P('tvs') + '/' + key).set(d2);
        case 6:
          tst[key] = d2;
          _context31.n = 7;
          return addLog(doc.room, "".concat(doc.size ? doc.size + '" ' : '').concat(serial, " delivered"), 'No', 'Yes');
        case 7:
          _context31.n = 11;
          break;
        case 8:
          f = [['room', 'Room', rn], ['size', 'Size'], ['spot', 'Spot'], ['decoder', 'Decoder']];
          _i12 = 0, _f = f;
        case 9:
          if (!(_i12 < _f.length)) {
            _context31.n = 11;
            break;
          }
          _f$_i = _slicedToArray(_f[_i12], 3), k = _f$_i[0], l = _f$_i[1], fn = _f$_i[2];
          if (!(String(old[k] || '') !== String(doc[k] || ''))) {
            _context31.n = 10;
            break;
          }
          _context31.n = 10;
          return addLog(doc.room, "".concat(serial, " ").concat(l), fn ? fn(old[k]) : old[k], fn ? fn(doc[k]) : doc[k]);
        case 10:
          _i12++;
          _context31.n = 9;
          break;
        case 11:
          $('s-res').textContent = 'Saved';
          render();
          setTimeout(function () {
            $('sveil').hidden = true;
          }, 600);
          _context31.n = 13;
          break;
        case 12:
          _context31.p = 12;
          _t61 = _context31.v;
          $('s-res').textContent = 'Not saved. Try again.';
        case 13:
          return _context31.a(2);
      }
    }, _callee29, null, [[3, 12]]);
  }));
  $('copy').onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31() {
    var lines, _t64;
    return _regenerator().w(function (_context33) {
      while (1) switch (_context33.p = _context33.n) {
        case 0:
          lines = ['Serial\tSize\tRoom\tSpot\tDecoder\tTime'].concat(_toConsumableArray(Object.values(scans).map(function (s) {
            return [s.serial, s.size, rn(s.room), s.spot, s.decoder, s.at].join('\t');
          })));
          _context33.p = 1;
          _context33.n = 2;
          return navigator.clipboard.writeText(lines.join('\n'));
        case 2:
          $('copymsg').textContent = "Copied ".concat(lines.length - 1, " scans");
          _context33.n = 4;
          break;
        case 3:
          _context33.p = 3;
          _t64 = _context33.v;
          $('copymsg').textContent = 'Copy blocked here';
        case 4:
          return _context33.a(2);
      }
    }, _callee31, null, [[1, 3]]);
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
    phs = {};
    stk = {};
    accs = {};
    mrg = {};
    mrgAsk = null;
    logs = [];
    render();
    subscribe();
  };
  var yrArm = 0;
  $('newyr').onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32() {
    var ny, _i13, _Object$entries, _Object$entries$_i, id, o, from, _t65;
    return _regenerator().w(function (_context34) {
      while (1) switch (_context34.p = _context34.n) {
        case 0:
          if (db) {
            _context34.n = 1;
            break;
          }
          $('logmsg').textContent = 'Needs you signed in.';
          return _context34.a(2);
        case 1:
          ny = String(_callSpread(Math.max, Math, _toConsumableArray(years.map(Number)).concat([+Y])) + 1);
          if (!(Date.now() - yrArm > 5000)) {
            _context34.n = 2;
            break;
          }
          yrArm = Date.now();
          $('logmsg').textContent = "Tap again to start ".concat(ny, ". Room counts and notes carry over. Ticks, scans and photos start fresh. ").concat(Y, " stays as it is.");
          return _context34.a(2);
        case 2:
          yrArm = 0;
          $('logmsg').textContent = 'Starting ' + ny + '…';
          _context34.p = 3;
          _context34.n = 4;
          return db.doc('years/' + ny).set({
            from: Y,
            at: new Date().toISOString(),
            by: me
          });
        case 4:
          _i13 = 0, _Object$entries = Object.entries(ov);
        case 5:
          if (!(_i13 < _Object$entries.length)) {
            _context34.n = 7;
            break;
          }
          _Object$entries$_i = _slicedToArray(_Object$entries[_i13], 2), id = _Object$entries$_i[0], o = _Object$entries$_i[1];
          _context34.n = 6;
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
          _i13++;
          _context34.n = 5;
          break;
        case 7:
          from = Y;
          Y = ny;
          try {
            localStorage.setItem('qtc-year', Y);
          } catch (e) {}
          _context34.n = 8;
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
          _context34.n = 10;
          break;
        case 9:
          _context34.p = 9;
          _t65 = _context34.v;
          $('logmsg').textContent = 'Not started. You may only have view access.';
        case 10:
          return _context34.a(2);
      }
    }, _callee32, null, [[3, 9]]);
  }));
  try {
    var v = localStorage.getItem('qtc-view');
    if (v && $('v-' + v)) setView(v);
  } catch (e) {}
  drawYears();
  var APPV = '41';
  var vChk = 0;
  verCheck();
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) verCheck();
  });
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
