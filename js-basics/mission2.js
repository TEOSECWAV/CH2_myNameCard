console.log(`호이스팅 확인: ${getBaseFee(17)}`);

function getBaseFee(age) {
  if (Number.isNaN(age)) return null;

  if (age < 20) {
    return 40000;
  } else if (age < 65) {
    return 60000;
  } else {
    return 30000;
  }
}

const getWeekendFee = function (day) {
  switch (day) {
    case "토":
    case "일":
      return 5000;
    default:
      return 0;
  }
};

const applyDiscount = (fee, isMember, hasCoupon = false) => {
  if (!isMember) return fee;

  let result = Math.round(fee * 0.9);

  if (hasCoupon) result -= 5000;
  return result;
};

function calcFee(ageText, day, isMember, hasCoupon) {
  const age = Number(ageText);
  const base = getBaseFee(age);
  if (base === null) return null;

  const fee = base + getWeekendFee(day);
  return applyDiscount(fee, isMember, hasCoupon);
}

console.log(`이수영: ${calcFee("17", "토", true, true)}`);
console.log(`김칸트: ${calcFee("30", "화", true)}`);
console.log(
  `정우주: ${calcFee("abc", "월", false, false) ?? "나이를 확인해주세요"}`,
);

const members = [
  { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
  {
    name: "김칸트",
    ageText: "30",
    day: "화",
    isMember: true,
    hasCoupon: false,
  },
  {
    name: "박건강",
    ageText: "70",
    day: "일",
    isMember: false,
    hasCoupon: true,
  },
  {
    name: "최하늘",
    ageText: "45",
    day: "수",
    isMember: false,
    hasCoupon: false,
  },
];

members.push({
  name: "정우주",
  ageText: "abc",
  day: "월",
  isMember: false,
  hasCoupon: false,
});
members.unshift({
  name: "한바다",
  ageText: "8",
  day: "일",
  isMember: true,
  hasCoupon: false,
});

console.log(
  `수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막 ${members.at(-1).name}`,
);

function forEachMember(list, action) {
  for (const m of list) {
    action(m);
  }
}
