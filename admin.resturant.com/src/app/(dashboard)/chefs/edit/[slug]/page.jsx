"use client";
import Image from "next/image";
import Link from "next/link";
import React, { use, useEffect, useState } from "react";
import { MdOutlinePhotoCamera } from "react-icons/md";
import { IoIosList } from "react-icons/io";
import {
  showChefApi,
  updateChefApi,
} from "@/features/chefs/services/chefs";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation"; // Next.js router for navigation
import SectionSkeleton from "@/components/Loader/Skeleton/PageHeaderSkeleton";
import EditChefSkeletonForm from "@/components/Loader/Skeleton/ChefFormSkeleton";

const EditChef = ({ params }) => {
  const { slug } = use(params);
  const [file, setFile] = useState(null);
  const [chef, setChef] = useState({});
  const router = useRouter();
  const [loading,setLoading] = useState(false);
  // Validation schema
  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .required("Name is required")
      .min(3, "Name must be at least 3 characters")
      .max(50, "Name must be less than 50 characters"),
    image: Yup.mixed().required("Image is required"),
  });
  //  formik submit section
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: { name: chef?.title || "", image: chef?.chef_image || null },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const formData = new FormData();
        formData.append("title", values.name);
        file && formData.append("chef_image", file ? file : null);
        formData.append("_method", "PUT");
        await updateChefApi(slug, formData); // Replace with your API logic
        router.push("/chefs");
      } catch (error) {
        console.error("Error submitting chef data:", error);
      }
    },
  });
  //  find single chef data
  useEffect(() => {
    setLoading(true);
    showChefApi(slug).then((res) => {
      setChef(res);
      setLoading(false);
    });
    setLoading(false);
  }, [slug]);
if(loading){
  return <div>
    <SectionSkeleton/>
    <EditChefSkeletonForm/>
  </div>
}
  return (
    <div>
      {/* Page Header */}
      <section className="flex justify-between shadow-md p-4 px-6 rounded-md bg-white mb-3">
        <h2 className="font-semibold text-xl text-black">Chefs Edit</h2>
        <Link href="/chefs">
          <div className="border border-green-500 rounded-full p-1 w-full">
            <IoIosList className="text-black" />
          </div>
        </Link>
      </section>

      {/* Form Section */}
      <section className="py-4 flex justify-center text-gray-700">
        <div className="shadow-md md:w-2/4 p-4">
          <form onSubmit={formik.handleSubmit} className="space-y-4">
            {/* Chef Name */}
            <div className="w-full">
              <label htmlFor="name">Chef Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter chef's name"
                className={`w-full outline-none border rounded-lg px-2 py-3 ${
                  formik.touched.name && formik.errors.name
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.name}
              />
              {formik.touched.name && formik.errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.name}
                </p>
              )}
            </div>

            {/* Image Update */}
            <div>
              <span>Chef Image Update:</span>
              <EditPreviousImage
                setFile={(file) => {
                  setFile(file);
                  formik.setFieldValue("image", file);
                }}
                formik={formik}
              />
              {formik.touched.image && formik.errors.image && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.image}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                Update
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default EditChef;

const EditPreviousImage = ({ setFile, formik }) => {
  const [previewImage, setPreviewImage] = useState(null);

  const handlePreviewImage = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile); // Store the selected file
      setPreviewImage(URL.createObjectURL(selectedFile)); // Create a preview URL
    }
  };

  return (
    <div className="flex justify-center">
      <label htmlFor="image" className="cursor-pointer relative">
        <input
          type="file"
          id="image"
          name="image"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            handlePreviewImage(e);
            formik.setFieldTouched("image", true);
          }}
        />
        <Image
          src={
            previewImage
              ? previewImage
              : `${process.env.NEXT_PUBLIC_API_BASE_URL}${formik?.values?.image}`
          }
          className="rounded-full w-36 h-36"
          width={150}
          height={150}
          alt="Preview"
        />
        <span className="absolute right-4 bottom-3 rounded-full bg-gray-400 p-2">
          <MdOutlinePhotoCamera />
        </span>
      </label>
    </div>
  );
};
