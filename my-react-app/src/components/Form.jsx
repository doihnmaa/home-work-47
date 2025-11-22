import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  name: Yup.string()
    .required("Ім'я обов'язкове")
    .min(2, "Мінімум 2 символи"),
  email: Yup.string()
    .email("Невірний формат email")
    .required("Email обов'язковий"),
  password: Yup.string()
    .min(6, "Мінімум 6 символів")
    .required("Пароль обов'язковий"),
});

export default function MyForm() {
  return (
    <div style={{ maxWidth: "400px", margin: "0 auto" }}>
      <h2>Форма реєстрації</h2>

      <Formik
        initialValues={{ name: "", email: "", password: "" }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          console.log("Форма відправлена:", values);
          alert("Форма успішно відправлена");
          resetForm();
        }}
      >
        {() => (
          <Form>
            <label>Ім'я:</label>
            <Field name="name" type="text" />
            <ErrorMessage
              name="name"
              component="div"
              style={{ color: "red", fontSize: "14px" }}
            />
            <label>Email:</label>
            <Field name="email" type="email" />
            <ErrorMessage
              name="email"
              component="div"
              style={{ color: "red", fontSize: "14px" }}
            />
            <label>Пароль:</label>
            <Field name="password" type="password" />
            <ErrorMessage
              name="password"
              component="div"
              style={{ color: "red", fontSize: "14px" }}
            />

            <button type="submit" style={{ marginTop: "10px" }}>
              Відправити
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
