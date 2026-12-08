const indexDB = 
    window.indexedDB ||
    window.mozIndexedDB ||
    window.webkitIndexedDB ||
    window.msIndexedDB ||
    window.shimIndexedDB;


const request = indexDB.open("quizDatabase", 2);

request.onerror = function (event) {
    console.error("An error occuered with IndexedDB");
    console.error(event);
};

request.onupgradeneeded = () => {
    const db = request.result;

    if (!db.objectStoreNames.contains("multiple-choice")){
        db.createObjectStore("multiple-choice", {
            keyPath: "quiz_id"
        });
    }
    
    if (!db.objectStoreNames.contains("fill-in")){
        db.createObjectStore("fill-in", {
            keyPath: "quiz_id"
        });
    }
};


request.onsuccess = () => {
    const db = request.result;
}
    

export function putEntry(storeName, data){
    const db = request.result;

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, "readwrite");
        const store = transaction.objectStore(storeName);
        const rq = store.put(data);

        rq.onsuccess = () => {
            resolve(rq.result);
        };

        rq.onerror = () => {
            reject(rq.error);
        };
    });
}

export function getEntry(storeName, key) {
    const db = request.result;

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, "readonly");
        const store = transaction.objectStore(storeName);
        const rq = store.get(key);

        rq.onsuccess = () => resolve(rq.result);
        rq.onerror = () => reject(rq.error);
    });

}

export function deleteEntry(storeName, key) {
    const db = request.result;

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, "readwrite");
        const store = transaction.objectStore(storeName);

        const rq = store.delete(key);

        rq.onsuccess = () => resolve();
        rq.onerror = () => reject(rq.error);

        transaction.onabort = () => reject(transaction.error);
    });
}

// export function putMC(quizId, answers){
//     const db = request.result;
    
//     putEntry(db, "multiple-choice", 
//                 {quiz_id: quizId, 
//                  answers: answers});
// }


// export async function getMC(quizId){
//     const db = request.result;
//     const data =  await getEntry(db, "multiple-choice", quizId);
//     if (!data) return null;
//     return data.answers;
// }

// export function deleteMC(quizId){
//     const db = request.result;
//     deleteEntry(db, "multiple-choice", quizId);
// }

// // 

// export function putFI(quizId, answers){
//     const db = request.result;
    
//     putEntry(db, "fill-in", 
//                 {quiz_id: quizId, 
//                  answers: answers});
// }


// export async function getFI(quizId){
//     const db = request.result;
//     const data =  await getEntry(db, "fill-in", quizId);
//     if (!data) return null;
//     return data.answers;
// }

// export function deleteFI(quizId){
//     const db = request.result;
//     deleteEntry(db, "fill-in", quizId);
// }


