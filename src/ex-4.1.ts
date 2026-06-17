type User = {
  id: string;
  name: string;
  age?: number;
};

function isAdult(user: User): boolean {
  return (user.age) ? user.age >= 18 : false
}

const result = isAdult({ id: "u01", name: "John" });
console.log(result); // ควรได้ false

// Error ที่เจอคือ argument ที่ใส่เข้าไปใน function ไม่มี key age ทำให้ใช้เปรียบเทียบกับเลข 18 ไม่ได้