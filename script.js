    async function getPapers(){

        try{
            const response = await fetch("https://upadhayay.github.io/db.json");
            const data = await response.json();
            
            console.log(data)

            const papersSection = document.getElementById("Papers");

            for (let paper of data.books){

                const newPaperDiv = document.createElement("div");
                const paperImg = document.createElement("img");
                const paperTitle = document.createElement("p");
                const paperYear = document.createElement("p");
                const paperPublished = document.createElement("p");
                
                paperImg.src = "images/paperIcon.png";
                paperImg.alt = "Paper Image";

                paperTitle.textContent = `Name: ${paper.title}`;
                paperYear.textContent = `Year: ${paper.year}`;
                paperPublished.textContent = `Published: ${paper.published}`;

                newPaperDiv.classList.add("paper");

                papersSection.appendChild(newPaperDiv);
                newPaperDiv.appendChild(paperImg);
                newPaperDiv.appendChild(paperTitle);
                newPaperDiv.appendChild(paperYear);
                newPaperDiv.appendChild(paperPublished);
            }

            
        }
        catch{
            console.error("Error fetching papers data: ")
        }
    }
    getPapers();