
import dotenv from "dotenv";
import { ingestDocument } from "./services/ingestion.service.js";

dotenv.config();

const sampleDocument = `
# MongoDB Overview

MongoDB is a NoSQL database that stores information
in flexible, JSON-like documents called BSON documents.

Unlike traditional relational databases, MongoDB does
not require a fixed table structure. This allows
developers to store data with different structures.

## Collections and Documents

MongoDB stores documents inside collections.
A collection is similar to a table in a relational
database, while a document is similar to a row.

Documents contain fields and values. These values
can include strings, numbers, arrays, nested objects,
and dates.

## Indexing

MongoDB supports indexes to improve query performance.
Without indexes, MongoDB may need to scan every document
in a collection to find matching records.

Developers can create single-field, compound,
multikey, and text indexes.

## Aggregation Pipeline

MongoDB provides an aggregation pipeline for processing
and transforming data.

The pipeline consists of multiple stages such as
$match, $group, $sort, and $project.

These stages allow developers to filter, group,
and transform documents efficiently.
`;

async function main() {
  try {
    const result = await ingestDocument({
      content: sampleDocument,
      sourceName: "mongodb-overview.txt",
    });

    console.log("\nIngestion result:");
    console.log(JSON.stringify(result, null, 2));

  } catch (error) {
    console.error("Ingestion failed:", error);
    process.exit(1);
  }
}

main();

