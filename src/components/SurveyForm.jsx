/*
  Component นี้เป็นหน้าหลักของ Form

  หน้าที่:
  - แสดงช่องกรอกข้อมูล
  - เรียก Function จาก App

  State และ Validation
  ไม่ควรอยู่ตรงนี้
*/

import TextField from "./TextField";
import MovieList from "./MovieList";
import { movies } from "../constants/movies";


export default function SurveyForm({
  data,
  onChange,
  onSubmit,
  onReset
}) {


  return (

    <div
      className="
        w-full
        max-w-md
        rounded-xl
        bg-white
        p-6
        shadow-lg
      "
    >

      <div
        className="
          mb-6
          rounded-t-xl
          bg-purple-700
          p-5
          text-white
        "
      >

        <h1 className="text-xl font-bold">
          🎬 Movie Survey
        </h1>

      </div>



      <TextField
        label="ชื่อ *"
        name="name"
        placeholder="กรุณากรอกชื่อของคุณ"
        value={data.name}
        onChange={onChange}
      />


      <TextField
        label="อีเมล *"
        name="email"
        type="email"
        placeholder="example@email.com"
        value={data.email}
        onChange={onChange}
      />



      <MovieList
        movies={movies}
        selectedMovie={data.movie}
        onChange={onChange}
      />



      <div className="mt-6">

        <label className="mb-2 block text-sm font-medium">
          ความคิดเห็นเกี่ยวกับหนัง
        </label>


        <textarea
          name="comment"
          value={data.comment}
          onChange={onChange}
          placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
          className="
            h-32
            w-full
            rounded-lg
            border
            border-gray-300
            p-3
          "
        />

      </div>



      <div
        className="
          mt-6
          flex
          justify-between
        "
      >

        <button
          onClick={onReset}
          className="
            rounded-lg
            border
            px-5
            py-2
          "
        >
          รีเซ็ต
        </button>


        <button
          onClick={onSubmit}
          className="
            rounded-lg
            bg-purple-700
            px-5
            py-2
            text-white
          "
        >
          ส่งแบบสำรวจ
        </button>


      </div>


    </div>

  );
}