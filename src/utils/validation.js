/*
รวม Function ตรวจสอบข้อมูล
Component ไม่ต้องรู้วิธี Validate

  ตรวจสอบว่า Email อยู่ในรูปแบบถูกต้องหรือไม่

  Return:
  true  = Email ถูกต้อง
  false = Email ไม่ถูกต้อง
*/

export function validateEmail(email) {

    return /\S+@\S+\.\S+/.test(email);
  
  }