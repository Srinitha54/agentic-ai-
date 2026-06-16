import os
import chromadb
from pypdf import PdfReader

from services.embedding_service import get_embedding
from services.bedrock_service import generate_response


DB_PATH = "./chroma_db"

client = chromadb.PersistentClient(
    path=DB_PATH
)

collection = client.get_or_create_collection(
    name="energy_docs"
)


def load_pdf_text(pdf_path):

    reader = PdfReader(pdf_path)

    text = ""

    for page in reader.pages:
        text += page.extract_text() + "\n"

    return text


def chunk_text(
    text,
    chunk_size=500,
    overlap=100
):

    chunks = []

    start = 0

    while start < len(text):

        end = start + chunk_size

        chunks.append(
            text[start:end]
        )

        start += chunk_size - overlap

    return chunks


def build_index():

    if collection.count() > 0:
        return

    pdf_path = "data/energy.pdf"

    text = load_pdf_text(pdf_path)

    chunks = chunk_text(text)

    for idx, chunk in enumerate(chunks):

        embedding = get_embedding(chunk)

        collection.add(
            ids=[str(idx)],
            documents=[chunk],
            embeddings=[embedding]
        )


def answer_question(question):

    build_index()

    query_embedding = get_embedding(question)

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=3
    )

    docs = results["documents"][0]

    if len(docs) == 0:
        return "I don't have that information"

    context = "\n\n".join(docs)

    prompt = f"""
You are an energy-domain assistant.

Answer ONLY using the context below.

If answer is not present in context,
reply exactly:

I don't have that information

Context:
{context}

Question:
{question}
"""

    return generate_response(prompt)