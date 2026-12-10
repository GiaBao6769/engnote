import { getJson, getComponent, isExistingPath, params} from "./main.js"

const permission = params.get("per");

// const main = document.querySelector("main");
const groupContainer = document.getElementById("GROUP-CONTAINER");

const articlesJson = await getJson("./articles.json");
const indirectPathJson = await getJson("./indirect_path.json");

const defaultThumbnailPath = "./images/no_thumbnail2.jpg";

// console.log(articlesJson);

// This is a copy of the same function in parseMarkdown, rename to a better name, make the code not terminate if anything fails
async function getMetadata(mdPath){
    const res = await fetch(`./articles/${mdPath}`);
    if (!res.ok){
        throw new Error(
            `Failed to load article: ${res.status}`         
        );
    }
    const md = await res.text();

    const match = md.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);

    if (!match) {
        throw new Error(`Metadata not found ${mdPath}`);
    }

    const metadataText = match[1];

    const metadata = {};

    for (const line of metadataText.split(/\r?\n/)) {
        const colon = line.indexOf(":");
        if (colon === -1) continue;

        const key = line.slice(0, colon).trim();
        const value = line.slice(colon + 1).trim();

        metadata[key] = value.replace(/^["']|["']$/g, "").replace(/\\n/g, "\n");
    }

    return metadata;
}

function getArticlePath(path, isIndirectPath){
    if (isIndirectPath) return indirectPathJson[path];
    return path;
}

async function createCard(path, isIndirectPath = false){

    const card = await getComponent("#ARTICLE-CARD-TEMP");

    const metadata = await getMetadata(getArticlePath(path, isIndirectPath))
        .catch(err => {
            throw new Error(`Cannot get metadata of ${path}`);
        });

    const a = card.querySelector("a");

    if (isIndirectPath){
        a.href = `article.html?ip=${path}`+ (permission ? `&per=${permission}` : "");
    }
    else {
        a.href = `article.html?p=${path}`+ (permission ? `&per=${permission}` : "");
    }

    const cardTitle = card.querySelector(".card-title");
    const cardDesc = card.querySelector(".card-desc");
    const cardThumbnail = card.querySelector(".article-thumbnail");
    const cardDate = card.querySelector(".card-date");


    cardTitle.textContent = metadata["title"];
    cardDesc.textContent = metadata["description"];
    cardDate.textContent = metadata["update-date"];
    
    cardThumbnail.onerror = () => {
        cardThumbnail.onerror = null;
        cardThumbnail.src = defaultThumbnailPath;
    };

    cardThumbnail.src = metadata["thumbnail"] || defaultThumbnailPath;
 
    return card;
}

// Will fix once article.json overhauled
async function addGroup(group, parentDiv){
    for (let obj of group["paths"]){
        // if (obj["type"] == "group")

        // temporary check for normal paths
        if (typeof obj === "string"){
            try{
                const card = await createCard(obj);
                parentDiv.appendChild(card);
            }
            catch (err) {
                console.error(err);
            }
        }

        else if (obj["type"] == "indirect-path"){
            try{
                const card = await createCard(obj["path"], true);
                parentDiv.appendChild(card);
            }
            catch (err) {
                console.log(err);
            }
        }

    }

    
}

async function loadCategory(category){
    for (const group of articlesJson[category]){

        // create the center section for articles
        const div = document.createElement("div");
        div.classList.add("center-section");
    
        const h1 = document.createElement("h1");
        h1.textContent = group["name"];
        h1.classList.add("formal");
        div.appendChild(h1);
    
        groupContainer.appendChild(div);
    
        addGroup(group, div);
    }
}




const category = params.get("c") || "english";

loadCategory(category);