Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.RandomVariableGenerator = undefined;
const i = require('uuid');
const r = require('../core/app-constants.js');
const a = require('../utils/shared-constants.js');
const s = [
  'gmail.com',
  'yahoo.com',
  'outlook.com',
  'hotmail.com',
  'apple.com',
  'icloud.com',
  'hey.com',
  'example.com'
];
const o = [
  'Bode',
  'Boehm',
  'Bogan',
  'Bogisich',
  'Borer',
  'Bosco',
  'Botsford',
  'Boyer',
  'Boyle',
  'Bradtke',
  'Brakus',
  'Braun',
  'Breitenberg',
  'Brekke',
  'Brooks',
  'Brown',
  'Bruen',
  'Bryant',
  'Buckridge',
  'Butler',
  'Byrne',
  'Campbell',
  'Carroll',
  'Carter',
  'Cartwright',
  'Casper',
  'Cassin',
  'Champlin',
  'Chase',
  'Christiansen',
  'Clark',
  'Cole',
  'Coleman',
  'Collier',
  'Collins',
  'Conn',
  'Connelly',
  'Conroy',
  'Considine',
  'Cook',
  'Cooper',
  'Corkery',
  'Cormier',
  'Corwin',
  'Cox',
  'Cremin',
  'Crist',
  'Crona',
  'Cronin',
  'Crooks',
  'Cruickshank',
  'Cummerata',
  'Cummings',
  'Dach',
  'Daniel',
  'Dare',
  'Daugherty',
  'Davis',
  'Deckow',
  'Denesik',
  'Diaz',
  'Dibbert',
  'Dickens',
  'Dicki',
  'Dickinson',
  'Dietrich',
  'Donnelly',
  'Dooley',
  'Douglas',
  'Doyle',
  'DuBuque',
  'Durgan',
  'Ebert',
  'Edwards',
  'Effertz',
  'Eichmann',
  'Emard',
  'Emmerich',
  'Erdman',
  'Ernser',
  'Evans',
  'Fadel',
  'Fahey',
  'Farrell',
  'Fay',
  'Feeney',
  'Feest',
  'Feil',
  'Ferry',
  'Fisher',
  'Flatley',
  'Flores',
  'Foster',
  'Frami',
  'Franecki',
  'Friesen',
  'Fritsch',
  'Funk',
  'Garcia',
  'Gaylord',
  'Gerhold',
  'Gerlach',
  'Gibson',
  'Gislason',
  'Gleason',
  'Gleichner',
  'Glover',
  'Goldner',
  'Gonzales',
  'Gonzalez',
  'Goodwin',
  'Gorczany',
  'Gottlieb',
  'Goyette'
];
const c = 'format';
const u = 'modify';
class l {
  static sleep(e) {
    return new Promise((t) => setTimeout(t, e));
  }
  static resolveRandomVariables(e) {
    try {
      if (!e) {
        return e;
      }
      var t = JSON.stringify(e);
      this.variableList.forEach((e) => {
        let n = (0, a.getRandomVariableRegex)(e);
        let i = t.match(n);
        if (i) {
          i.forEach((n) => {
            let i;
            let s = new RegExp(n);
            if (e === r.RandomVariableType.date || e == r.RandomVariableType.dateISO) {
              let t = (0, a.getRandomVariableRegex)(e, true);
              let r = n.match(t);
              let s = (r?.groups && r.groups[c]) || '';
              let o = (r?.groups && r.groups[u]) || '';
              i = this.generateRandomValue(e, [s, o]);
            } else {
              let t = n.replace('{{', '').replace('}}', '').split(',');
              i = this.generateRandomValue(e, t.slice(1));
            }
            t = t.replace(s, i.toString());
          });
        }
      });
      return JSON.parse(t);
    } catch (e) {}
    return e;
  }
  static generateRandomValue(e, t) {
    let n;
    switch (e) {
      case r.RandomVariableType.guid:
        n = this.generateGuid();
        break;
      case r.RandomVariableType.name:
        n = this.userName();
        break;
      case r.RandomVariableType.string:
      case r.RandomVariableType.randomString:
        n = this.generateRandomString();
        break;
      case r.RandomVariableType.number:
      case r.RandomVariableType.randomNumber:
        n = this.generateRandomNumber(t[0]?.trim(), t[1]?.trim());
        break;
      case r.RandomVariableType.email:
      case r.RandomVariableType.randomEmail:
        n = this.generateRandomEmail();
        break;
      case r.RandomVariableType.date:
        n = this.Date(t[0]?.trim(), t[1]?.trim());
        break;
      case r.RandomVariableType.bool:
        n = this.generateRandomBool();
        break;
      case r.RandomVariableType.enum:
        n = this.Enum(t);
        break;
      case r.RandomVariableType.dateISO:
        n = this.DateISO(t[1]?.trim());
        break;
      default:
        n = '';
    }
    return n;
  }
  static generateGuid() {
    return (0, i.v4)();
  }
  static userName() {
    return o[this.RandomNumber(0, o.length - 1)];
  }
  static generateRandomString() {
    let e = (0, i.v4)().split('-').pop();
    return `${o[this.RandomNumber(0, o.length - 1)]} ${e}`;
  }
  static generateRandomBool() {
    return Math.random() < 0.5;
  }
  static Enum(e) {
    if (!e || e.length == 0) {
      return '';
    }
    return e[Math.floor(Math.random() * e.length)].trim();
  }
  static generateRandomNumber(e, t) {
    let n = 1;
    let i = 1000000;
    let r = i;
    if (e) {
      try {
        let t = parseInt(e);
        n = t >= 990000 ? 1 : t;
      } catch (e) {
        n = 1;
      }
    } else {
      n = 1;
    }
    if (t) {
      try {
        let e = parseInt(t);
        r = e > i ? i : e;
      } catch (e) {
        r = i;
      }
    } else {
      r = i;
    }
    return this.RandomNumber(n, r);
  }
  static RandomNumber(e, t) {
    return Math.floor(Math.random() * (t - e + 1)) + e;
  }
  static generateRandomEmail() {
    let e = (0, i.v4)().split('-').pop();
    return `${o[this.RandomNumber(0, o.length - 1)]}.${e}@${s[this.RandomNumber(0, s.length - 1)]}`;
  }
  static Date(e, t) {
    if (!e && !t) {
      return new Date().getTime();
    }
    if (!e) {
      let e = new Date();
      this.applyDateModification(e, t);
      return e.getTime();
    }
    if ((e = (e = e.substring(1).trim()).replace(/'/g, '').replace(/"/g, '')) === 'X') {
      let e = new Date();
      this.applyDateModification(e, t);
      return Math.floor(e.getTime() / 1000);
    }
    let n = new Date();
    this.applyDateModification(n, t);
    let i = n.getFullYear();
    let r = i.toString().substring(2, 4);
    let a = (n.getMonth() + 1).toString().padStart(2, '0');
    let s = n.getDate().toString().padStart(2, '0');
    let o = n.getHours().toString().padStart(2, '0');
    let c = n.getMinutes().toString().padStart(2, '0');
    let u = n.getSeconds().toString().padStart(2, '0');
    let l = n.getMilliseconds().toString().padStart(3, '0');
    return (e = (e = (e = (e = (e = (e = (e = e
      .replace('YYYY', i.toString())
      .replace('YY', r)).replace('MM', a)).replace('DD', s)).replace('hh', o)).replace(
      'mm',
      c
    )).replace('ss', u))
      .replace('fff', l)
      .replace('ff', l));
  }
  static applyDateModification(e, t) {
    if (!t) {
      return;
    }
    t = t.substring(1).trim();
    let n = JSON.parse((0, a.fixJsonString)(t));
    e.setFullYear(e.getFullYear() + (n.year || 0));
    e.setMonth(e.getMonth() + (n.mon || 0));
    e.setDate(e.getDate() + (n.day || 0));
    e.setHours(e.getHours() + (n.hour || 0));
    e.setMinutes(e.getMinutes() + (n.min || 0));
    e.setSeconds(e.getSeconds() + (n.sec || 0));
  }
  static DateISO(e) {
    let t = new Date();
    this.applyDateModification(t, e);
    return t.toISOString();
  }
}
exports.RandomVariableGenerator = l;
l.variableList = [
  r.RandomVariableType.guid,
  r.RandomVariableType.bool,
  r.RandomVariableType.enum,
  r.RandomVariableType.string,
  r.RandomVariableType.name,
  r.RandomVariableType.randomString,
  r.RandomVariableType.number,
  r.RandomVariableType.randomNumber,
  r.RandomVariableType.email,
  r.RandomVariableType.randomEmail,
  r.RandomVariableType.date,
  r.RandomVariableType.dateISO
];
