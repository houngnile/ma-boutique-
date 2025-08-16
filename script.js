//Initialisation de Stripe avec votre clé publique
const stripe = Stripe("votre_clé_publique_stripe");

// Créez un objet Elements à partir de Stripe
const elements = stripe.elements();

// Créez un élément de carte bancaire
const card = elements.create("card");

// Montez l'élément sur votre page (assurez-vous que vous avez un élément avec l'id #card-element dans votre HTML)
card.mount("#card-element");

// Lorsque l'utilisateur clique sur "Checkout"
document.getElementById("checkout").addEventListener("click", async () => {
    const response = await fetch("http://localhost:5000/create-payment", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            amount: 1000, // Exemple : 10€ en centimes
            currency: "eur",
        }),
    });

    const data = await response.json();

    if (data.clientSecret) {
        // Confirmer le paiement avec le client secret
        stripe.confirmCardPayment(data.clientSecret, {
            payment_method: {
                card: card, // Utiliser l'élément card ici
                billing_details: {
                    name: "Nom du client", // Vous pouvez ajouter d'autres détails comme l'email, l'adresse, etc.
                },
            },
        }).then(result => {
            if (result.error) {
                // Afficher une erreur si le paiement échoue
                console.error("Erreur de paiement :", result.error);
                alert("Erreur lors du paiement. Veuillez réessayer.");
            } else if (result.paymentIntent && result.paymentIntent.status === "succeeded") {
                // Afficher un message si le paiement est réussi
                alert("Paiement réussi !");
            }
        });
    } else {
        alert("Erreur lors de la création du paiement !");
    }
});