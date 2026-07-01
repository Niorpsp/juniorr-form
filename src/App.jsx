/*
เป็นศูนย์กลางของ Application
เก็บข้อมูลที่ผู้ใช้กรอก
ควบคุมว่าแสดง Form หรือ Summary
*/
import { useState } from "react";
import SurveyForm from "./components/SurveyForm";
import Summary from "./components/Summary";

import { validateEmail } from "./utils/validation";


function App() {

  /*
    formData คือข้อมูลทั้งหมดที่ผู้ใช้กรอก

    เราเก็บข้อมูลที่เกี่ยวข้องกับแบบสำรวจไว้ด้วยกัน
    เพราะข้อมูลเหล่านี้ถูกส่งพร้อมกันตอน Submit
  */
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    movie: "",
    comment: "",
  });


  /*
    submitted ใช้บอกว่า

    false = ยังอยู่หน้าแบบสอบถาม
    true = ส่งข้อมูลสำเร็จแล้ว ให้แสดงหน้าสรุป
  */
  const [submitted, setSubmitted] = useState(false);

  /*
    Function นี้ใช้จัดการเวลาผู้ใช้พิมพ์ข้อมูล

    เช่น:
    - พิมพ์ชื่อ
    - พิมพ์ email
    - เลือกหนัง
    - แสดงความคิดเห็น

    เราใช้ name ของ input เป็นตัวบอกว่า
    ต้องแก้ข้อมูลช่องไหน
  */
  const handleChange = (event) => {

    const { name, value } = event.target;


    setFormData({
      ...formData,
      [name]: value,
    });

  };

  /*
    ตรวจสอบข้อมูลก่อนส่งแบบสอบถาม

    ถ้าข้อมูลไม่ครบ
    จะหยุดทันทีและแจ้งเตือนผู้ใช้
  */
  const handleSubmit = () => {


    if (!formData.name) {

      alert("โปรดใส่ชื่อของคุณ");

      return;

    }

    if (!formData.email) {

      alert("โปรดใส่อีเมลของคุณ");

      return;

    }

    if (!validateEmail(formData.email)) {

      alert("รูปแบบอีเมลไม่ถูกต้อง");

      return;

    }

    if (!formData.movie) {

      alert("กรุณาเลือกหนังที่คุณชอบ");

      return;

    }

    /*
      ถ้าผ่านทุก Validation
      เปลี่ยนไปหน้า Summary
    */
    setSubmitted(true);

  };

  /*
    Reset ข้อมูลทั้งหมด
    เพื่อให้ผู้ใช้เริ่มทำแบบสอบถามใหม่
  */
  const handleReset = () => {

    setFormData({
      name: "",
      email: "",
      movie: "",
      comment: "",
    });

    setSubmitted(false);

  };

  return (

    <main className="min-h-screen bg-gray-100 flex items-center justify-center">


      {
        submitted ?


        /*
          ถ้าส่งข้อมูลสำเร็จ
          แสดงหน้าสรุปข้อมูล
        */
        (
          <Summary
            data={formData}
            onReset={handleReset}
          />
        )
        :
        /*
          ถ้ายังไม่ได้ส่ง
          แสดงแบบสอบถาม
        */
        (
          <SurveyForm

            data={formData}

            onChange={handleChange}

            onSubmit={handleSubmit}

            onReset={handleReset}

          />

        )

      }


    </main>

  );

}


export default App;