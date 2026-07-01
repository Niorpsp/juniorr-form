/*
รายการภาพยนตร์ที่นำไปแสดงในหน้าแบบสอบถาม
แยกออกมาเป็นไฟล์ต่างหาก
เพื่อไม่ให้ Component มีข้อมูลปนกับหน้าที่แสดงผล

มีหน้าทีเก็บข้อมูลหนัง
ไม่เกี่ยวกับ UI
ถ้าเพิ่มหนังใหม่ แก้แค่ไฟล์นี้
*/
export const movies = [
    { title: "Avatar", year: "2009", director: "James Cameron" },
    { title: "Inception", year: "2010", director: "Christopher Nolan" },
    { title: "Interstellar", year: "2014", director: "Christopher Nolan" },
    { title: "The Shawshank Redemption", year: "1994", director: "Frank Darabont" },
    { title: "Pulp Fiction", year: "1994", director: "Quentin Tarantino" },
    { title: "Parasite", year: "2019", director: "Bong Joon-ho" }
  ];