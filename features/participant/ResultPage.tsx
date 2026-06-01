"use client";
import React, { useEffect, useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import { useParams } from "next/navigation";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DoneIcon from "@mui/icons-material/Done";
import {
  getQuestionById,
  getSubmissionById,
  getTestById,
  getUserName,
  optionLabel,
} from "@/shared/storage";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import DetailCard from "./components/DetailCard";
import ResultSkeleton from "./components/ResultSkeleton";
import moment from "moment";
const ResultPage = ({ isSharedPage = false }: { isSharedPage: boolean }) => {
  const { submissionId } = useParams();
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const submission = useMemo(
    () => getSubmissionById(submissionId),
    [submissionId],
  );
  const test = getTestById(submission?.testId);

  const [shareUrl] = useState(
    () =>
      `${typeof window !== "undefined" && window?.location.origin}/share/results/${submission?.id}`,
  );

  const participantName = submission
    ? getUserName(submission.participantId)
    : "";

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 450);
    return () => window.clearTimeout(timeout);
  }, []);

  if (loading) {
    return <ResultSkeleton />;
  }

  const copyShareLink = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
  };

  if (!submission || !test) {
    return (
      <Alert severity="error" role="alert">
        Result not found.
      </Alert>
    );
  }
  const isTestInMinutes = Boolean(submission?.timeTakenSeconds > 60);

  return (
    <>
      {isSharedPage && (
        <Grid sx={{ mb: 3 }}>
          <Typography component={"h2"} variant="h1">
            Shared assessment result
          </Typography>
          <Typography variant="body2">
            Review assignment score summary and per-question breakdown.
          </Typography>
        </Grid>
      )}
      <PageHeader
        title={test?.title}
        action={
          <Button
            variant="outlined"
            startIcon={copied ? <DoneIcon /> : <ContentCopyIcon />}
            onClick={() => void copyShareLink()}
          >
            {copied ? "Copied" : "Share"}
          </Button>
        }
      />

      <Box
        component={"section"}
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(4, minmax(0, 1fr))",
          },
          mb: 3,
        }}
      >
        <DetailCard title={"Participant"} value={participantName} />
        <DetailCard
          title={"Score"}
          value={`${submission?.score}/${submission?.total}`}
          tone={submission?.passed ? "success" : "error"}
        />
        <DetailCard
          title={`Time taken (${isTestInMinutes ? "min" : "sec"})`}
          value={
            isTestInMinutes
              ? moment.utc(submission?.timeTakenSeconds * 1000).format("m:ss")
              : submission?.timeTakenSeconds.toString()
          }
        />
      </Box>
      <Card component="section">
        <CardContent sx={{ p: 0 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            sx={{ justifyContent: "space-between", p: 3, pb: 1 }}
          >
            <Typography variant="h2">Breakdown</Typography>
            <Chip
              label={submission?.passed ? "Passed" : "Failed"}
              color={submission?.passed ? "success" : "error"}
            />
          </Stack>
          <Box sx={{ overflowX: "auto" }}>
            <Table aria-label="Per question result">
              <TableHead>
                <TableRow>
                  <TableCell>Question</TableCell>
                  <TableCell>Your answer</TableCell>
                  <TableCell>Correct answer</TableCell>
                  <TableCell>Outcome</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {submission?.breakdown.map((item) => {
                  const question = getQuestionById(item.questionId);
                  const selectedLabel =
                    question && item.selected
                      ? `${item.selected}. ${optionLabel(question, item.selected)}`
                      : "Not answered";
                  const correctLabel = question
                    ? `${item.correct}. ${optionLabel(question, item.correct)}`
                    : item.correct;

                  return (
                    <TableRow key={item.questionId}>
                      <TableCell>
                        {question?.question ?? item.questionId}
                      </TableCell>
                      <TableCell>{selectedLabel}</TableCell>
                      <TableCell>{correctLabel}</TableCell>
                      <TableCell>
                        <Chip
                          label={item.isCorrect ? "Correct" : "Incorrect"}
                          color={item.isCorrect ? "success" : "error"}
                          variant="outlined"
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Box>
        </CardContent>
      </Card>
    </>
  );
};

export default ResultPage;
