import { useFormik } from "formik";
import * as Yup from "yup";


const validationSchema = Yup.object({
  name: Yup.string()
    .min(3, "Name must be at 3 latters at least")
    .required("please write your name"),

  email: Yup.string()
    .email("your email is't right")
    .required("please write your email"),

  password: Yup.string()
    .min(6, "the password must be 6 latters at least")
    .required("Please provid the password"),
});

export default function SignUp() {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
    },

    validationSchema,

    onSubmit: (values) => {
      console.log(values);
    },
  });

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col w-md bg-white p-8 rounded-xl shadow-black/20 hover:shadow-2xl transition-shadow duration-300"
      >
        <h1 className="text-center font-bold text-3xl">Sign up</h1>

        {/* Name */}
        <label>Name</label>
        <input
          type="text"
          name="name"
          className="border-gray-300 border-2 rounded-md px-3 py-3.5 focus:border-blue-500 outline-none"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.name}
        />
        {formik.touched.name && formik.errors.name && (
          <p className="text-red-500 text-sm">{formik.errors.name}</p>
        )}

        {/* Email */}
        <label>Email</label>
        <input
          type="email"
          name="email"
          className="border-gray-300 border-2 rounded-md px-3 py-3.5 focus:border-blue-500 outline-none"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
        />
        {formik.touched.email && formik.errors.email && (
          <p className="text-red-500 text-sm">{formik.errors.email}</p>
        )}

        {/* Password */}
        <label>Password</label>
        <input
          type="password"
          name="password"
          className="border-gray-300 border-2 rounded-md px-3 py-3.5 focus:border-blue-500 outline-none"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.password}
        />
        {formik.touched.password && formik.errors.password && (
          <p className="text-red-500 text-sm">{formik.errors.password}</p>
        )}

        <button
          type="submit"
          className="bg-indigo-700 py-2.5 text-white rounded-xl transition-all cursor-pointer hover:bg-indigo-800 mt-4"
        >
          Send
        </button>
      </form>
    </div>
  );
}
