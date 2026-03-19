document.addEventListener('DOMContentLoaded', () => {

    const modal1 = document.getElementById("first-modal");
    const modalTrigger = document.querySelector(".modal-trigger");
    const exits = document.querySelectorAll(".exit");
    const modalContainers = document.querySelectorAll(".modal-container");
    const nextButtons = document.querySelectorAll(".next");
    const previousButtons = document.querySelectorAll(".prev");
    const closeButtons = document.querySelectorAll(".close-modal");
    const finishButton = document.querySelector(".finish");
    const errorAlerts = document.querySelectorAll(".alert")
    


    modalTrigger.addEventListener("click", () => {
        modal1.classList.add("active");
    });

    exits.forEach((exit, index) => {
        exit.addEventListener("click", () => {
            modalContainers[index].classList.remove("active");
        });
    });

    closeButtons.forEach((closeButton, index) => {
        closeButton.addEventListener("click", () => {
            modalContainers[index].classList.remove("active");
        });
    });

    nextButtons.forEach((nextButton, index) => {
        nextButton.addEventListener("click", () => {
            if(validation(index)){
                modalContainers[index].classList.remove("active");
                modalContainers[index + 1].classList.add("active");
            }
        });
    });

    previousButtons.forEach((previousButton, index) => {
        previousButton.addEventListener("click", () => {
            modalContainers[index].classList.add("active");
            modalContainers[index + 1].classList.remove("active");
        });
    });
    
    finishButton.addEventListener("click", () => {
        modalContainers[4].classList.remove("active");
    });



    
    function validation(index){
        
        switch (index) {

            case 0:

                let name = document.getElementById("name_user").value;
                let surname = document.getElementById("surname_user").value;
                let dateNaissance = document.getElementById("date_naissance").value;
                let result_name = document.getElementById("name")
                let result_age = document.getElementById("Age")

                if(name === "") {
                    errorAlerts[index].classList.add("active")
                    errorAlerts[index].textContent = "Le nom ne doit pas être vide"
                    setTimeout(() => {
                        errorAlerts[index].classList.remove("active");
                    }, 3000)
                    return false;
                }else if(surname === "") {
                    errorAlerts[index].classList.add("active")
                    errorAlerts[index].textContent = "Le prénom ne doit pas être vide"
                    setTimeout(() => {
                        errorAlerts[index].classList.remove("active");
                    }, 3000)
                    return false;
                }else if(dateNaissance === "") {
                    errorAlerts[index].classList.add("active")
                    errorAlerts[index].textContent = "La date de naissance ne doit pas être vide"
                    setTimeout(() => {
                        errorAlerts[index].classList.remove("active");
                    }, 3000)
                    return false;
                }else{
                    let age = new Date(dateNaissance)
                    let date = age.getFullYear()
                    let toDay = new Date()
                    let dateDay = toDay.getFullYear()
                    let DateYear = dateDay - date

                    result_name.textContent = name + " " + surname;
                    result_age.textContent = DateYear + " ans";
                    return true;
                }

            break;

            case 1:
                    
                let technos = document.querySelectorAll('input[name="techno"]:checked');
                let experience = document.getElementById("comp")
                let all = ""


                if(technos.length > 3) {
                    errorAlerts[index].classList.add("active")
                    errorAlerts[index].textContent = "Vous ne pouvez pas choisir plus de 3 technologies"
                    setTimeout(() => {
                        errorAlerts[index].classList.remove("active");
                    }, 3000)
                    return false;
                }else if(technos.length === 0) {
                    errorAlerts[index].classList.add("active")
                    errorAlerts[index].textContent = "Vous devez choisir au moins une technologie"
                    setTimeout(() => {
                        errorAlerts[index].classList.remove("active");
                    }, 3000)
                    return false;
                }else{
                    technos.forEach(techno => {
                        all = techno.value + ", " + all;
                        experience.textContent = all;
                    })
                    return true;
                }
            break;

            case 2:

                let year = document.querySelector("input[name='experience']:checked");
                let result_experience = document.getElementById("experience_year")
                
                if(year === null){
                    errorAlerts[index].classList.add("active")
                    errorAlerts[index].textContent = "vous devez choisir une année"
                    setTimeout(() => {
                        errorAlerts[index].classList.remove("active");
                    }, 3000)
                    return false
                }else{
                    result_experience.textContent = `${year.value}`;
                    return true;
                };
                
                    
            break;

            case 3:

                let contrats = document.querySelector("input[name='contrat_type']:checked")
                const container = document.querySelector(".contrat")
                const typeContrat = document.getElementById("contrat_end")
                let select = document.getElementById("select")
                
                if(contrats === null){
                    errorAlerts[index].classList.add("active")
                    errorAlerts[index].textContent = "vous devez choisir un contrat"
                    setTimeout(() => {
                        errorAlerts[index].classList.remove("active");
                    }, 3000)
                    return false
                }else if(contrats.value === "CDD"){
                    container.classList.add("active");
                    if(select.value === ""){
                        errorAlerts[index].classList.add("active")
                        errorAlerts[index].textContent = "vous devez choisir une date"
                        setTimeout(() => {
                            errorAlerts[index].classList.remove("active");
                        }, 3000)
                        return false
                    }
                    typeContrat.textContent = "CDD";
                    return true
                }else if(contrats.value === "CDI"){
                    setTimeout(() => {
                        container.classList.remove("active");
                    }, 1000)
                    typeContrat.textContent = "CDI";
                    return true
                }
                
            break;
        }
    }
});


