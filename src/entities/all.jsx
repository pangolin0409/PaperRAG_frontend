export const Paper = {
  "name": "Paper",
  "type": "object",
  "properties": {
    "title": {
      "type": "string",
      "description": "Paper title"
    },
    "filename": {
      "type": "string",
      "description": "Original filename"
    },
    "authors": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "List of authors"
    },
    "year": {
      "type": "integer",
      "description": "Publication year"
    },
    "doi": {
      "type": "string",
      "description": "DOI identifier"
    },
    "arxiv_id": {
      "type": "string",
      "description": "arXiv identifier"
    },
    "file_url": {
      "type": "string",
      "description": "PDF file URL"
    },
    "abstract": {
      "type": "string",
      "description": "Paper abstract"
    },
    "keywords": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "Keywords/tags"
    },
    "ingestion_status": {
      "type": "string",
      "enum": [
        "pending",
        "processing",
        "completed",
        "failed"
      ],
      "default": "pending",
      "description": "Vector DB ingestion status"
    }
  },
  "required": [
    "title",
    "filename"
  ]
};

export const SearchQuery = {
  "name": "SearchQuery",
  "type": "object",
  "properties": {
    "query": {
      "type": "string",
      "description": "Search query text"
    },
    "model_used": {
      "type": "string",
      "description": "LLM model used for answer"
    },
    "prompt_mode": {
      "type": "string",
      "enum": [
        "summary",
        "technical",
        "citation_heavy",
        "custom"
      ],
      "description": "Prompt mode used"
    },
    "answer": {
      "type": "string",
      "description": "Generated answer"
    },
    "retrieval_results": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "paper_id": {
            "type": "string"
          },
          "chunk_text": {
            "type": "string"
          },
          "score": {
            "type": "number"
          },
          "page_number": {
            "type": "integer"
          }
        }
      },
      "description": "Search retrieval results"
    }
  },
  "required": [
    "query"
  ]
};