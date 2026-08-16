from docx import Document


def extract_docx_text(file_path):
    """
    Reads a DOCX file and returns all text.
    """

    document = Document(file_path)

    text = ""

    for paragraph in document.paragraphs:
        text += paragraph.text + "\n"

    return text