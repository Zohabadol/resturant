"use client";
import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Info, Trash } from "phosphor-react";
import { useCallback, useState } from "react";
import {
  Upload,
  UploadBody,
  UploadFooter,
  UploadIcon,
  UploadText,
} from "keep-react";
import Image from "next/image";
import { handleChefSubmit } from "@/features/chefs/services/chefs";
import Link from "next/link";
import { IoIosList } from "react-icons/io";

const ImageUploadForm = () => {
  // Validation Schema
  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .required("Name is required")
      .min(3, "Name must be at least 3 characters")
      .max(50, "Name must be less than 50 characters"),
    image: Yup.mixed()
      .required("Image is required")
      .test(
        "fileType",
        "Unsupported file format",
        (value) =>
          !value || (value && ["image/jpeg", "image/png"].includes(value.type))
      )
      .test(
        "fileSize",
        "File size is too large (Max: 2MB)",
        (value) => !value || (value && value.size <= 2 * 1024 * 1024)
      ),
  });

  // Form Submission
  const handleSubmit = async (values) => {
    const formData = new FormData();
    formData.append("title", values.name);
    formData.append("chef_image", values.image);
    await handleChefSubmit(formData);
    // if (formikRef.current) {
    //   formikRef.current.resetForm();
    // }
  };

  return (
    <>
      <section className="flex justify-between shadow-md p-4 px-6 rounded-md bg-white mb-3">
        <h2 className=" font-semibold text-xl text-black">Chefs</h2>
        <Link href="/chefs">
          <div className="border border-green-500 rounded-full  p-1 w-full">
            <IoIosList className="text-black" />
          </div>
        </Link>
      </section>
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">
          <h2 className="mb-6 text-2xl font-semibold text-center text-gray-800">
            Upload Form
          </h2>
          <Formik
            initialValues={{ name: "", image: null }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ setFieldValue, values }) => (
              <Form className="space-y-6">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="name"
                    className="block mb-2 text-sm font-medium text-gray-700"
                  >
                    Name
                  </label>
                  <Field
                    name="name"
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                  <ErrorMessage
                    name="name"
                    component="div"
                    className="mt-1 text-sm text-red-500"
                  />
                </div>
                {/* Image Upload */}
                <div>
                  <UploadComponent
                    setFieldValue={setFieldValue}
                    values={values}
                  />
                  <ErrorMessage
                    name="image"
                    component="div"
                    className="mt-1 text-sm text-red-500"
                  />
                </div>
                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    className="w-full px-4 py-2 text-white bg-indigo-600 rounded-lg shadow hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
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

export default ImageUploadForm;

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
                  className="flex items-center justify-between border-l-4 border-l-metal-100 bg-metal-25 px-4 py-2.5 text-left text-body-4 font-normal capitalize text-metal-600 dark:border-l-metal-600 dark:bg-metal-800 dark:text-metal-300"
                >
                  {file.name}
                  <Trash
                    size={16}
                    color="red"
                    onClick={() => {
                      setFiles([]);
                      setFieldValue("image", null);
                    }}
                  />
                </li>
              ))}
            </ul>
          </>
        )}
      </UploadFooter>
    </Upload>
  );
};
