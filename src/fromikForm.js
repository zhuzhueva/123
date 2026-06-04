import { useFormik } from "formik";
import * as Yup from "yup";
import { FaUser, FaEnvelope, FaPaperPlane } from "react-icons/fa";

export default function FormikForm() {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: ""
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .max(15, '姓名最多 15 個字')
        .required('此欄位為必填'),
      email: Yup.string()
        .email('請輸入有效的電子郵件地址')
        .required('此欄位為必填')
    }),
    onSubmit: (values) => {
      console.log(values);
    }
  });

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #ccc",
    marginTop: 6,
    outline: "none",
    boxSizing: "border-box"
  };

  const labelStyle = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontWeight: 600,
    marginTop: 16
  };

  const buttonStyle = {
    marginTop: 20,
    padding: "12px 18px",
    borderRadius: 10,
    border: "none",
    background: "#007bff",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: 8
  };

  return (
    <form onSubmit={formik.handleSubmit} style={{ background: "#f8f9ff", padding: 24, borderRadius: 16, boxShadow: "0 18px 40px rgba(16, 24, 40, 0.08)" }}>
      <div style={labelStyle}>
        <FaUser style={{ color: "#0d6efd" }} />
        <label htmlFor="name">Your Name</label>
      </div>
      <input
        type="text"
        id="name"
        name="name"
        style={inputStyle}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.name}
      />
      {formik.touched.name && formik.errors.name ? (
        <div style={{ color: "red", marginTop: 4 }}>{formik.errors.name}</div>
      ) : null}

      <div style={labelStyle}>
        <FaEnvelope style={{ color: "#0d6efd" }} />
        <label htmlFor="email">Your E-Mail</label>
      </div>
      <input
        type="email"
        id="email"
        name="email"
        style={inputStyle}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.email}
      />
      {(formik.touched.email || formik.submitCount > 0) && formik.errors.email ? (
        <div style={{ color: "red", marginTop: 4 }}>{formik.errors.email}</div>
      ) : null}

      <button type="submit" style={buttonStyle}>
        <FaPaperPlane />
        Submit
      </button>
    </form>
  );
}
