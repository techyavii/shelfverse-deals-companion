"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { db } from "@/lib/Firebase";
import { doc, setDoc } from "firebase/firestore";
import { Modal, ModalBody, ModalContent, ModalFooter, ModalTrigger } from "@/components/ui/animated-modal";
import { CheckCircle, Loader2 } from "lucide-react";

export function WishlistModal() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    if (!name.trim() || !email.trim()) {
      setError("Please enter your name and email.");
      setLoading(false);
      return;
    }

    try {
      const visitorId = Date.now().toString();
      await setDoc(doc(db, "visitors", visitorId), {
        name: name.trim(),
        email: email.trim(),
        timestamp: new Date().toISOString(),
      });
      setSuccess(true);
      setName("");
      setEmail("");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <div className="fixed bottom-6 right-6 z-50">
      <Modal >
        <ModalTrigger className="bg-primary hover:bg-primary/90 transition-all items-center gap-2 text-white font-semibold px-4 py-2 rounded-full text-lg shadow-md">
          <span className="text-black text-sm">Join Us</span>
          <motion.span
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        </ModalTrigger>
        <ModalBody>
          <ModalContent className="p-6 rounded-xl bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700">
            <div className="text-center">
              {success ? (
                <div className="flex flex-col items-center gap-4">
                  <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
                  <h4 className="text-2xl font-bold mb-2">Thank You!</h4>
                  <p className="text-muted-foreground">
                    You have been added to the wishlist. We’ll notify you soon! 
                  </p>
                </div>
              ) : (
                <>
                  <h4 className="text-2xl font-bold mb-2 text-black">Join the Wishlist</h4>
                  <p className="text-muted-foreground mb-4">
                    Get notified about updates and exclusive offers!
                  </p>
                  <form onSubmit={handleSubmit} className="grid gap-4">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-primary"
                      disabled={loading}
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-primary"
                      disabled={loading}
                      required
                    />
                    {error && (
                      <p className="text-sm text-center text-red-500">{error}</p>
                    )}
                    <button
                      type="submit"
                      className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-black font-semibold px-6 py-2 rounded-lg transition-all disabled:opacity-70"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        "Join Wishlist"
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </ModalContent>
        </ModalBody>
      </Modal>
    </div>
    </>
  );
}

export default WishlistModal;
