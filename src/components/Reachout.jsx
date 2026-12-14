
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Send } from "lucide-react";

const ReachOut = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onTouched",
  });

  const onSubmit = async (data) => {
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        setIsSuccess(true);
        setMessage(result.message);
        reset();
      } else {
        setIsSuccess(false);
        setMessage(result.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      setIsSuccess(false);
      setMessage("Unable to send your message. Please try again.");
      console.error(error);
    }
  };

  return (
    <section className="w-full mt-32 px-6 md:px-20 mb-24">
      <div className="text-center mb-14">
        <p className="text-4xl md:text-5xl font-bold">
          Reach Out <span>To Us</span>
        </p>

        <p className="text-sm text-gray-500 mt-4 max-w-lg mx-auto leading-6">
          Have a project in mind or want to know more about what we do?
          We'd love to hear from you. Let's create something amazing together.
        </p>
      </div>

      <div className="w-full max-w-2xl mx-auto">
        <div className="border border-gray-200 rounded-2xl p-6 md:p-10 shadow-sm bg-white">
          <div className="mb-8">
            <p className="text-2xl font-semibold">Send us a message</p>
            <p className="text-sm text-gray-500 mt-2">
              Fill in the form below and we'll get back to you.
            </p>
          </div>

          {!isSuccess ? (
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
              <input
                type="hidden"
                value="5db53081-2fef-48b5-9fe9-928c964be9e7"
                {...register("access_key")}
              />

              <input
                type="hidden"
                value="Website Contact Form"
                {...register("from_name")}
              />

              <input
                type="checkbox"
                className="hidden"
                style={{ display: "none" }}
                {...register("botcheck")}
              />

              <div>
                <label htmlFor="name" className="text-sm font-medium">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  className={`w-full mt-2 border rounded-xl px-4 py-3 outline-none transition-all ${
                    errors.name
                      ? "border-red-500 focus:ring-2 focus:ring-red-100"
                      : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  }`}
                  {...register("name", {
                    required: "Full name is required",
                    maxLength: {
                      value: 80,
                      message: "Name cannot exceed 80 characters",
                    },
                  })}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="text-sm font-medium">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className={`w-full mt-2 border rounded-xl px-4 py-3 outline-none transition-all ${
                    errors.email
                      ? "border-red-500 focus:ring-2 focus:ring-red-100"
                      : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  }`}
                  {...register("email", {
                    required: "Email address is required",
                    pattern: {
                      value: /^\S+@\S+\.\S+$/,
                      message: "Please enter a valid email address",
                    },
                  })}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="subject" className="text-sm font-medium">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="What is this about?"
                  className={`w-full mt-2 border rounded-xl px-4 py-3 outline-none transition-all ${
                    errors.subject
                      ? "border-red-500 focus:ring-2 focus:ring-red-100"
                      : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  }`}
                  {...register("subject", {
                    required: "Please enter a subject",
                  })}
                />
                {errors.subject && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="text-sm font-medium">
                  Your Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell us about your project..."
                  className={`w-full mt-2 border rounded-xl px-4 py-3 outline-none resize-none transition-all ${
                    errors.message
                      ? "border-red-500 focus:ring-2 focus:ring-red-100"
                      : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  }`}
                  {...register("message", {
                    required: "Please enter your message",
                    minLength: {
                      value: 10,
                      message: "Your message must be at least 10 characters",
                    },
                  })}
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {message && (
                <p className="text-red-500 text-sm">{message}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center justify-center gap-3 bg-black text-white rounded-xl py-4 hover:bg-gray-800 active:scale-[0.98] transition-all duration-300 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-10">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-4xl">
                ✓
              </div>

              <h3 className="text-2xl font-semibold text-green-600 mt-6">
                Message Sent!
              </h3>

              <p className="text-gray-500 mt-3">{message}</p>

              <button
                onClick={() => {
                  setIsSuccess(false);
                  setMessage("");
                  reset();
                }}
                className="mt-6 text-blue-600 hover:underline"
              >
                Send another message
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReachOut;
