"use client";
import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { publicRequest } from "@/utils/axios";
import { handleLoginSubmit } from "@/features/auth/services/login";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Toastify } from "@/components/Toastify/Toastify";

const DashboardLogin = () => {
   
  // password show hide state check
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };
  // form initial values
  const initialValues = {
    email: "",
    password: "",
  };
  // form validation schema
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });
  // submit function
  const handleSubmit = async(values) => {
    // login api function 
    const result =await handleLoginSubmit(values)
    if(result){
      setToken(result.data.data.token);
          router.push("/dashboard");  
    } 
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-4 bg-white shadow-lg rounded-md">
        <div className="flex justify-center pb-2">
          <Image
            src={"/logo/logo.jpg"}
            width={50}
            height={50}
            className="rounded-full"
            alt="loading..."
          />
        </div>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, isSubmitting }) => (
            <Form>
              {/* email section  */}
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-medium text-gray-600"
                >
                  Email *
                </label>
                <Field
                  type="email"
                  id="email"
                  name="email"
                  className={`text-gray-600 w-full px-4 py-2 border rounded-md focus:ring focus:ring-blue-200 focus:outline-none ${
                    errors.email && touched.email
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="mt-1 text-sm text-red-500"
                />
              </div>
              {/* password section  */}
              <div className="mb-4">
                <label
                  htmlFor="password"
                  className="block mb-2 text-sm font-medium text-gray-600"
                >
                  Password *
                </label>
                <div className="relative">
                  <Field
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    className={`text-gray-600 w-full px-4 py-2 border rounded-md focus:ring focus:ring-blue-200 focus:outline-none ${
                      errors.password && touched.password
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-2 flex items-center"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? (
                      <AiFillEyeInvisible className="text-gray-500" />
                    ) : (
                      <AiFillEye className="text-gray-500" />
                    )}
                  </button>
                </div>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="mt-1 text-sm text-red-500"
                />
              </div>

              <div>
                {/* submit button  */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:ring focus:ring-blue-200 focus:outline-none flex justify-center"
                >
                  {isSubmitting ? (
                    <span className="flex  items-center space-x-1">
                      <span> Loading </span>
                      <i className="w-2.5 h-2.5 rounded-full bg-gray-500 animate-stretch"></i>
                      <i className="w-2.5 h-2.5 rounded-full bg-gray-500 animate-stretch delay-100"></i>
                      <i className="w-2.5 h-2.5 rounded-full bg-gray-500 animate-stretch delay-200"></i>
                    </span>
                  ) : (
                    <span>Login </span>
                  )}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default DashboardLogin;
