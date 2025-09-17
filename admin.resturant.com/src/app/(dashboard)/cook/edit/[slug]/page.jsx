"use client";
import React, { use, useCallback, useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Trash, Info } from "phosphor-react";
import {
  Upload,
  UploadBody,
  UploadFooter,
  UploadIcon,
  UploadText,
} from "keep-react";
import Image from "next/image";
import Link from "next/link";
import { IoIosList } from "react-icons/io";
import {
  handleCookSubmit,
  showCookApi,
  updateCookApi,
} from "@/features/cooks/services/cook";
import { useRouter } from "next/navigation";

// Validation Schema
const validationSchema = Yup.object().shape({
  cook_name: Yup.string()
    .required("Cook name is required")
    .min(3, "Name must be at least 3 characters"),
  price: Yup.number()
    .required("Price is required")
    .positive("Price must be positive"),
  rating: Yup.number()
    .required("Rating is required")
    .min(1, "Minimum rating is 1")
    .max(5, "Maximum rating is 5"),
  about_cook: Yup.string()
    .required("About Cook is required")
    .max(200, "Maximum 200 characters"),
  image: Yup.mixed().required("Image is required"),
});

const EditCookForm = ({ params }) => {
  const { slug } = use(params);
  const [cook, setCook] = useState({});
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  // Handle Form Submit
  const handleSubmit = async (values) => {
    const formData = new FormData();
    formData.append("cook_name", values.cook_name);
    formData.append("price", values.price);
    formData.append("rating", values.rating);
    formData.append("about_cook", values.about_cook);
    formData.append("cook_image", values.image);
    formData.append("_method", 'PUT');
    console.log(values);
    await updateCookApi(slug,formData);
    router.push("/cook");
  };
  // show single cook food
  useEffect(() => {
    setLoading(true);
    showCookApi(slug).then((res) => {
      setCook(res);
      setLoading(false);
    });
    setLoading(false);
  }, [slug]);
  console.table(cook);
  return (
    <>
      <section className="flex justify-between shadow-md p-4 px-6 rounded-md bg-white mb-3">
        <h2 className=" font-semibold text-xl text-black">Cooks</h2>
        <Link href="/cook">
          <div className="border border-green-500 rounded-full p-1">
            <IoIosList className="text-black" />
          </div>
        </Link>
      </section>

      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">
          <h2 className="mb-6 text-2xl font-semibold text-center text-gray-800">
            Cook Form
          </h2>

          <Formik
           enableReinitialize={true}
            initialValues={{
              cook_name:  cook?.cook_name|| "",
              price:  cook?.price ||"",
              rating: cook?.rating|| "",
              about_cook: cook?.about_cook|| "",
              image: null,
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ setFieldValue, values }) => (
              <Form className="space-y-6">
                {/* Cook Name */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Cook Name
                  </label>
                  <Field
                    name="cook_name"
                    values={values?.cook_name}
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                  <ErrorMessage
                    name="cook_name"
                    component="div"
                    className="mt-1 text-sm text-red-500"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Price
                  </label>
                  <Field
                    name="price"
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                  <ErrorMessage
                    name="price"
                    component="div"
                    className="mt-1 text-sm text-red-500"
                  />
                </div>

                {/* Rating */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Rating
                  </label>
                  <Field
                    name="rating"
                    type="number"
                    min="1"
                    max="5"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                  <ErrorMessage
                    name="rating"
                    component="div"
                    className="mt-1 text-sm text-red-500"
                  />
                </div>

                {/* About Cook */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    About Cook
                  </label>
                  <Field
                    name="about_cook"
                    as="textarea"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                  <ErrorMessage
                    name="about_cook"
                    component="div"
                    className="mt-1 text-sm text-red-500"
                  />
                </div>

                {/* Image Upload */}
                <UploadComponent
                  setFieldValue={setFieldValue}
                  values={values}
                />

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    className="w-full px-4 py-2 text-white bg-indigo-600 rounded-lg shadow hover:bg-indigo-700"
                  >
                    Submit
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </>
  );
};

export default EditCookForm;

// Upload Component
const UploadComponent = ({ setFieldValue, values }) => {
  const [files, setFiles] = useState([]);

  const onDrop = useCallback((acceptedFiles) => {
    setFiles(acceptedFiles);
    setFieldValue("image", acceptedFiles[0]);
  }, []);

  return (
    <Upload
      options={{ onDrop }}
      className="cursor-pointer rounded-lg overflow-hidden"
    >
      <UploadBody className="p-3">
        <UploadIcon>
          <Image src="/icon/folder.svg" alt="folder" height={28} width={28} />
        </UploadIcon>
        <UploadText>
          <p className="text-body-3 font-medium text-metal-600 dark:text-white">
            Drag & Drop or Choose File to Upload
          </p>
          <p className="text-body-4 font-normal text-metal-400 dark:text-metal-300">
            JPG, PNG formats, up to 2 MB.
          </p>
        </UploadText>
      </UploadBody>
      <UploadFooter isFileExists={files.length > 0}>
        {files.length > 0 && (
          <>
            <p className="my-2 flex items-center gap-1 text-body-4 font-normal text-metal-600 dark:text-metal-300">
              <Info size={16} />
              Uploaded File
            </p>
            <ul className="space-y-1">
              {files.map((file) => (
                <li
                  key={file.name}
                  className="flex items-center justify-between bg-metal-25 px-4 py-2.5"
                >
                  {file.name}
                  <Trash size={16} color="red" onClick={() => setFiles([])} />
                </li>
              ))}
            </ul>
          </>
        )}
      </UploadFooter>
    </Upload>
  );
};
