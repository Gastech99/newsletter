"use client";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";

export default function Home() {
  const [email, setEmail] = useState("");
  const [isloading, setIsloading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Validation du format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Format d'email invalide.");
      return;
    }

    setIsloading(true);
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (response.ok) {
        toast.success("Abonnement réussi !");
        setEmail("");
      } else {
        // Affiche le message d'erreur renvoyé par l'API (existe déjà, etc.)
        toast.error(data.error || "Email déjà abonné ou invalid.");
      }
    } catch (error) {
      console.error("Erreur lors de la requête:", error);
      toast.error("Erreur lors de l'abonnement.");
    } finally {
      setIsloading(false);
    }
    setEmail("");
  };

  return (
    <>
      <div className="flex flex-col justify-center items-center h-screen">
        {/* Toast */}
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar
          closeOnClick
          draggable
          pauseOnHover
        />
        <div className="flex items-center m-6 md:w-[600px] bg-base-200 rounded-3xl">
          <div className="flex flex-col items-center w-full">
            <div className="h-[200px] w-full bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIWdJb_AQ9xCdJS6I9VjY3tcr-M5KZG0iW-Q&s')] bg-cover bg-center rounded-3xl mb-6"></div>
            <div className="w-full p-10 pt-0">
              <h1 className="text-2xl md:text-4xl font-bold text-dracula">
                Abonne toi
              </h1>
              <p className="my-4 text-sm">
                Reçois chaque semaine les meilleurs articles sur le devops
                engineering, directement dans ta boîte mail.
              </p>
              <form
                onSubmit={handleSubmit}
                className="flex flex-row items-center w-full"
              >
                <input
                  type="email"
                  placeholder="email@example.com"
                  className="input input-bordered flex-1"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button className="btn btn-primary ml-2">S'abonner</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
