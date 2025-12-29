document.addEventListener('DOMContentLoaded', function() {
    var pourcentage = document.querySelector('.pourcentage');
    var pourcent = document.querySelector('.pourcent');
    var chargeur = document.querySelector('.chargeur');
    var batterie = document.querySelector('.batterie');

    if ('getBattery' in navigator) {
        navigator.getBattery().then(function(battery) {
            function updateBatteryStatus() {
                var level = battery.level * 100; // Calcul du niveau de la batterie 
                var calculBattery = Math.floor(level) + '%'; // Conversion en entier

                // Mise à jour de la hauteur et du texte
                pourcentage.style.height = calculBattery;
                pourcentage.innerText = calculBattery;
                pourcent.innerText = calculBattery;

                // Vérifier si la batterie est en charge
                if (battery.charging) {
                    batterie.classList.add('charging'); // Ajouter la classe pour l'animation de chargement
                    chargeur.style.display = 'block'; // Afficher l'indicateur de chargeur

                    // Définir la propriété CSS pour le niveau actuel
                    pourcentage.style.setProperty('--current-level', calculBattery);

                    // Ajouter la classe full si la batterie est pleine
                    if (level >= 100) {
                        pourcentage.classList.add('full');
                    } else {
                        pourcentage.classList.remove('full');
                    }
                } else {
                    batterie.classList.remove('charging'); // Retirer la classe si non en charge
                    chargeur.style.display = 'none'; // Masquer l'indicateur de chargeur

                    // Changement de couleur en fonction du niveau de la batterie
                    if (level < 15) {
                        pourcentage.style.backgroundColor = 'red'; // Rouge pour moins de 15%
                    } else {
                        pourcentage.style.backgroundColor = '#18f'; // Bleu sinon
                    }

                    // Retirer la classe full si non en charge
                    pourcentage.classList.remove('full');
                }
            }

            // Mettre à jour maintenant le niveau de la batterie 
            updateBatteryStatus();
            // Mettre à jour le niveau de la batterie lorsque celui-ci change
            battery.addEventListener('levelchange', updateBatteryStatus);
            // Mettre à jour l'affichage de l'indicateur de chargement lorsque l'état de charge change
            battery.addEventListener('chargingchange', updateBatteryStatus);
        });
    } else {
        pourcent.innerText = "L'API Battery Status n'est pas supportée par ce navigateur.";
    }
});







/* document.addEventListener('DOMContentLoaded', function() {
    var pourcentage = document.querySelector('.pourcentage');
    var pourcent = document.querySelector('.pourcent');
    var chargeur = document.querySelector('.chargeur');
    var batterie = document.querySelector('.batterie');

    if ('getBattery' in navigator) {
        navigator.getBattery().then(function(battery) {
            function updateBatteryStatus() {
                var level = battery.level * 100; // calcul du niveau de la batterie 
                var calculBattery = Math.floor(level) + '%'; // conversion en entier

                // Mise à jour de la hauteur et du texte
                pourcentage.style.height = calculBattery;
                pourcentage.innerText = calculBattery;
                pourcent.innerText = calculBattery;

                // Changement de couleur en fonction du niveau de la batterie
                if (level < 15) {
                    pourcentage.style.backgroundColor = 'red'; // Rouge pour moins de 15%
                } else {
                    pourcentage.style.backgroundColor = '#18f'; // Bleu sinon
                }


              // Afficher ou masquer l'indicateur de chargement
                if (battery.charging) {
                    chargeur.style.display = 'block'; // Afficher si en charge
                    batterie.classList.add('charging'); // Ajouter la classe pour l'animation de chargement
                } else {
                    chargeur.style.display = 'none'; // Masquer sinon
                    batterie.classList.remove('charging'); // Retirer la classe si non en charge
                }
            }

            // Mettre à jour maintenant le niveau de la batterie 
            updateBatteryStatus();
            // Mettre à jour le niveau de la batterie lorsque celui-ci change
            battery.addEventListener('levelchange', updateBatteryStatus);
            // Mettre à jour l'affichage de l'indicateur de chargement lorsque l'état de charge change
            battery.addEventListener('chargingchange', updateBatteryStatus);
        });
    } else {
        pourcent.innerText = "L'API Battery Status n'est pas supportée par ce navigateur.";
    }
});

 */






