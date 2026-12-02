const name = "이수영";
let ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

console.log(`회원: ${name} / 나이: ${ageText} / 강좌: ${course} (${day}요일)`);

const age = Number(ageText);
console.log(typeof ageText, typeof age);

if (ageText < 20) {
  ageGroup = "청소년";
  basefee = 40000;
} else if (ageText < 65) {
  ageGroup = "성인";
  basefee = 60000;
} else {
  ageGroup = "경로";
  basefee = 30000;
}
console.log(`구분: ${ageGroup} / 기본요금: ${basefee}원`);

const Member = isMember === true ? "회원" : "비회원";
let fee;
switch (day) {
  case "토":
  case "일": {
    fee = basefee + 5000;
    if (isMember === true) {
      fee = Math.round(fee * 0.9);
    }
    if (hasCoupon === true) {
      fee = fee - 5000;
    }
    console.log(`${course} 주말반 - ${Member} -> 월 수강료 ${fee}원`);
    break;
  }
  default: {
    fee = basefee;
    if (isMember === true) {
      fee = Math.round(fee * 0.9);
    }
    if (hasCoupon === true) {
      fee = fee - 5000;
    }

    console.log(`${course} 평일반 - ${Member} -> 월 수강료 ${fee}원`);
  }
}

for (let months = 1; months < 7; months++) {
  console.log(`${months}개월: ${months * fee}원`);
}

let total = 0;
let months = 0;

while (total < 300000) {
  total += fee;
  months++;
}
console.log(`${months}개월째에 누적 ${total}원으로 30만원 이상이 됩니다.`);
