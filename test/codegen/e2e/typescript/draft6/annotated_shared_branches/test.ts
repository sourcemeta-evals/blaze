import { Document } from "./expected";

// Valid: both branches of the choice say an instance is a string, and what
// stands beside them says nothing about what one looks like
const text: Document = "text";

// Invalid: a number is neither branch
// @ts-expect-error
const number: Document = 1;

// Valid: both branches say an instance is a string and nothing beside them
// says more, so what it generates stands where a string stands and a string
// stands where it does
declare const value: Document;
declare const plain: string;
const widened: string = value;
const narrowed: Document = plain;
