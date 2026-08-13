import documents from "./documentData";

// ============================================================
// STOP WORDS
// ============================================================

const stopWords = new Set([
  "what",
  "is",
  "are",
  "the",
  "a",
  "an",
  "how",
  "do",
  "does",
  "did",
  "i",
  "can",
  "could",
  "would",
  "me",
  "my",
  "your",
  "our",
  "their",
  "to",
  "of",
  "on",
  "in",
  "for",
  "and",
  "with",
  "about",
  "tell",
  "show",
  "explain",
  "when",
  "where",
  "who",
  "why",
  "please",
  "from",
  "this",
  "that",
  "it",
  "be",
  "there",
  "any",
  "all",
  "everything",
  "something",
  "information",
  "give",
  "me",
  "more",
  "details",
  "detail",
  "please",
]);

// ============================================================
// NORMALIZE TEXT
// ============================================================

function normalizeText(text = "") {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// ============================================================
// GET KEYWORDS
// ============================================================

function getKeywords(question) {
  return [
    ...new Set(
      normalizeText(question)
        .split(" ")
        .filter(
          (word) =>
            word.length > 2 &&
            !stopWords.has(word)
        )
    ),
  ];
}

// ============================================================
// MARKDOWN SECTION EXTRACTION
// ============================================================

function extractSections(content) {
  if (!content) {
    return [];
  }

  const lines = content.split("\n");

  const sections = [];

  let currentHeading = "Introduction";
  let currentContent = [];

  for (const line of lines) {
    const trimmedLine = line.trim();

    // --------------------------------------------------------
    // H1 / H2 / H3 HEADINGS
    // --------------------------------------------------------

    if (
      trimmedLine.startsWith("# ") ||
      trimmedLine.startsWith("## ") ||
      trimmedLine.startsWith("### ")
    ) {
      if (
        currentContent
          .join("\n")
          .trim()
      ) {
        sections.push({
          heading: currentHeading,
          content:
            currentContent
              .join("\n")
              .trim(),
        });
      }

      currentHeading = trimmedLine
        .replace(/^#{1,3}\s+/, "")
        .trim();

      currentContent = [];
    } else {
      currentContent.push(line);
    }
  }

  // ----------------------------------------------------------
  // LAST SECTION
  // ----------------------------------------------------------

  if (
    currentContent
      .join("\n")
      .trim()
  ) {
    sections.push({
      heading: currentHeading,
      content:
        currentContent
          .join("\n")
          .trim(),
    });
  }

  return sections;
}

// ============================================================
// TOPIC ALIASES
// ============================================================

const topicAliases = {
  "aws student builder": [
    "aws",
    "student",
    "builder",
    "group",
    "groups",
    "community",
    "mission",
    "students",
    "program",
  ],

  "student builder": [
    "student",
    "builder",
    "group",
    "groups",
    "community",
  ],

  "student builder groups": [
    "student",
    "builder",
    "groups",
    "community",
    "members",
    "leadership",
  ],

  "amazon bedrock": [
    "amazon",
    "bedrock",
    "foundation",
    "model",
    "models",
    "api",
    "rag",
    "generative",
    "ai",
    "generation",
  ],

  "bedrock": [
    "bedrock",
    "foundation",
    "model",
    "models",
    "rag",
    "ai",
    "generative",
  ],

  "rag": [
    "rag",
    "retrieval",
    "augmented",
    "generation",
    "embedding",
    "embeddings",
    "vector",
    "index",
    "retrieve",
    "chunks",
    "documents",
  ],

  "hackathon": [
    "hackathon",
    "teams",
    "team",
    "demo",
    "submission",
    "rules",
    "article",
    "aws",
    "project",
  ],

  "hackathon rules": [
    "hackathon",
    "teams",
    "team",
    "submission",
    "demo",
    "rules",
    "article",
  ],

  "join club": [
    "join",
    "club",
    "member",
    "membership",
    "portal",
    "signup",
    "registration",
  ],

  "meetings": [
    "meeting",
    "meetings",
    "wednesday",
    "time",
    "room",
    "schedule",
  ],

  "workshops": [
    "workshop",
    "workshops",
    "session",
    "sessions",
    "learning",
    "schedule",
  ],

  "builder center": [
    "builder",
    "center",
    "publish",
    "article",
    "publication",
    "screenshots",
    "hashtags",
  ],

  "aws account": [
    "aws",
    "account",
    "billing",
    "free",
    "tier",
    "alerts",
    "payment",
    "usage",
  ],

  "lambda": [
    "lambda",
    "api",
    "serverless",
    "gateway",
    "route",
    "routes",
    "function",
  ],

  "api gateway": [
    "api",
    "gateway",
    "lambda",
    "serverless",
    "route",
    "routes",
  ],

  "community": [
    "community",
    "group",
    "groups",
    "leader",
    "leadership",
    "members",
    "director",
    "contact",
  ],

  "contact": [
    "contact",
    "email",
    "phone",
    "leader",
    "technical",
    "director",
  ],

  "documents": [
    "document",
    "documents",
    "resource",
    "resources",
    "knowledge",
    "source",
    "sources",
  ],
};

// ============================================================
// GET ALIAS KEYWORDS
// ============================================================

function getAliasKeywords(question) {
  const normalizedQuestion =
    normalizeText(question);

  const aliases = [];

  Object.entries(topicAliases).forEach(
    ([topic, words]) => {
      if (
        normalizedQuestion.includes(topic)
      ) {
        aliases.push(...words);
      }
    }
  );

  return [
    ...new Set(aliases),
  ];
}

// ============================================================
// SCORE SECTION
// ============================================================

function scoreSection(
  question,
  section,
  document
) {
  const keywords =
    getKeywords(question);

  const aliasKeywords =
    getAliasKeywords(question);

  const allKeywords = [
    ...new Set([
      ...keywords,
      ...aliasKeywords,
    ]),
  ];

  const heading =
    normalizeText(section.heading);

  const content =
    normalizeText(section.content);

  const documentTitle =
    normalizeText(document.title);

  const documentName =
    normalizeText(document.name);

  const normalizedQuestion =
    normalizeText(question);

  let score = 0;

  // ==========================================================
  // KEYWORD MATCHING
  // ==========================================================

  allKeywords.forEach((keyword) => {
    // Heading match
    if (
      heading.includes(keyword)
    ) {
      score += 15;
    }

    // Document title match
    if (
      documentTitle.includes(keyword)
    ) {
      score += 9;
    }

    // Filename match
    if (
      documentName.includes(keyword)
    ) {
      score += 6;
    }

    // Content match
    if (
      content.includes(keyword)
    ) {
      score += 3;
    }
  });

  // ==========================================================
  // EXACT QUESTION PHRASE
  // ==========================================================

  const questionWords =
    normalizeText(question)
      .split(" ")
      .filter(
        (word) =>
          word.length > 2 &&
          !stopWords.has(word)
      );

  const meaningfulWords =
    questionWords.length;

  if (meaningfulWords > 0) {
    const matchedWords =
      questionWords.filter(
        (word) =>
          content.includes(word) ||
          heading.includes(word)
      ).length;

    const matchRatio =
      matchedWords /
      meaningfulWords;

    if (matchRatio >= 0.75) {
      score += 25;
    } else if (matchRatio >= 0.5) {
      score += 15;
    } else if (matchRatio >= 0.3) {
      score += 8;
    }
  }

  // ==========================================================
  // TOPIC-SPECIFIC BONUSES
  // ==========================================================

  if (
    normalizedQuestion.includes(
      "aws student builder"
    ) ||
    normalizedQuestion.includes(
      "student builder"
    )
  ) {
    if (
      heading.includes("mission") ||
      heading.includes("about") ||
      heading.includes("student builder") ||
      documentTitle.includes(
        "student builder"
      )
    ) {
      score += 30;
    }
  }

  // ----------------------------------------------------------

  if (
    normalizedQuestion.includes(
      "amazon bedrock"
    ) ||
    normalizedQuestion === "bedrock"
  ) {
    if (
      heading.includes("bedrock") ||
      heading.includes("what is") ||
      content.includes("foundation model")
    ) {
      score += 30;
    }
  }

  // ----------------------------------------------------------

  if (
    normalizedQuestion.includes(
      "hackathon"
    )
  ) {
    if (
      heading.includes("hackathon") ||
      heading.includes("team") ||
      heading.includes("submission") ||
      documentTitle.includes("hackathon")
    ) {
      score += 25;
    }
  }

  // ----------------------------------------------------------

  if (
    normalizedQuestion.includes(
      "builder center"
    )
  ) {
    if (
      heading.includes("builder") ||
      heading.includes("publish") ||
      heading.includes("article") ||
      documentTitle.includes("builder center")
    ) {
      score += 25;
    }
  }

  // ----------------------------------------------------------

  if (
    normalizedQuestion.includes(
      "aws account"
    )
  ) {
    if (
      heading.includes("account") ||
      heading.includes("billing") ||
      heading.includes("free tier") ||
      documentTitle.includes("account")
    ) {
      score += 25;
    }
  }

  // ----------------------------------------------------------

  if (
    normalizedQuestion.includes(
      "lambda"
    )
  ) {
    if (
      heading.includes("lambda") ||
      heading.includes("serverless") ||
      heading.includes("api") ||
      documentTitle.includes("lambda")
    ) {
      score += 25;
    }
  }

  // ----------------------------------------------------------

  if (
    normalizedQuestion.includes(
      "community"
    )
  ) {
    if (
      heading.includes("community") ||
      heading.includes("leadership") ||
      heading.includes("team") ||
      documentTitle.includes("community")
    ) {
      score += 25;
    }
  }

  return score;
}

// ============================================================
// FIND ALL RELEVANT SECTIONS
// ============================================================

function findRelevantSections(question) {
  const results = [];

  documents.forEach((document) => {
    const sections =
      extractSections(
        document.content
      );

    sections.forEach((section) => {
      const score =
        scoreSection(
          question,
          section,
          document
        );

      if (score > 0) {
        results.push({
          document,
          section,
          score,
        });
      }
    });
  });

  return results.sort(
    (a, b) =>
      b.score - a.score
  );
}

// ============================================================
// REMOVE DUPLICATE SECTIONS
// ============================================================

function removeDuplicateSections(
  results
) {
  const seen = new Set();

  return results.filter(
    (result) => {
      const key =
        `${result.document.id}-${result.section.heading}`;

      if (seen.has(key)) {
        return false;
      }

      seen.add(key);

      return true;
    }
  );
}

// ============================================================
// SEARCH DOCUMENTS
// ============================================================

export function searchDocuments(
  question
) {
  if (
    !question ||
    !question.trim()
  ) {
    return [];
  }

  let results =
    findRelevantSections(
      question
    );

  results =
    removeDuplicateSections(
      results
    );

  // ==========================================================
  // KEEP STRONG RESULTS
  // ==========================================================

  const strongResults =
    results.filter(
      (result) =>
        result.score >= 3
    );

  // ==========================================================
  // RETURN UP TO 12 RELEVANT SECTIONS
  // ==========================================================

  return strongResults
    .slice(0, 12)
    .map((result) => ({
      id:
        result.document.id,

      name:
        result.document.name,

      title:
        result.document.title,

      heading:
        result.section.heading,

      content:
        result.section.content,

      score:
        result.score,
    }));
}

// ============================================================
// GET BEST DOCUMENT
// ============================================================

export function getBestDocument(
  question
) {
  const results =
    searchDocuments(
      question
    );

  if (
    results.length === 0
  ) {
    return null;
  }

  return results[0];
}

// ============================================================
// GET MULTIPLE RELEVANT DOCUMENTS
// ============================================================

export function getRelevantDocuments(
  question
) {
  const results =
    searchDocuments(
      question
    );

  if (
    results.length === 0
  ) {
    return [];
  }

  // ==========================================================
  // GROUP BY DOCUMENT
  // ==========================================================

  const grouped =
    new Map();

  results.forEach((result) => {
    if (
      !grouped.has(
        result.id
      )
    ) {
      grouped.set(
        result.id,
        {
          id: result.id,
          name: result.name,
          title: result.title,
          sections: [],
          score: 0,
        }
      );
    }

    const document =
      grouped.get(
        result.id
      );

    document.sections.push({
      heading:
        result.heading,

      content:
        result.content,

      score:
        result.score,
    });

    document.score +=
      result.score;
  });

  // ==========================================================
  // SORT BY TOTAL RELEVANCE
  // ==========================================================

  return Array.from(
    grouped.values()
  )
    .sort(
      (a, b) =>
        b.score - a.score
    )
    .slice(0, 8);
}

// ============================================================
// GET ALL RELEVANT SOURCES
// ============================================================

export function getRelevantSources(
  question
) {
  const results =
    searchDocuments(
      question
    );

  if (
    results.length === 0
  ) {
    return [];
  }

  const sources = new Map();

  results.forEach((result) => {
    if (
      !sources.has(result.id)
    ) {
      sources.set(
        result.id,
        {
          id: result.id,
          name: result.name,
          title: result.title,
          score: result.score,
        }
      );
    } else {
      const existing =
        sources.get(
          result.id
        );

      existing.score +=
        result.score;
    }
  });

  return Array.from(
    sources.values()
  )
    .sort(
      (a, b) =>
        b.score - a.score
    )
    .slice(0, 8);
}