import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { sections, projectName } = await req.json();

    const sectionsText = Object.entries(sections)
      .map(([key, value]: [string, any]) => {
        return `## ${value.sectionTitle}\n${value.generatedContent}`;
      })
      .join("\n\n---\n\n");

    const systemPrompt = `당신은 창업 지원사업 사업계획서 전문 컨설턴트입니다.
디지플래닛 방식의 PSMT 구조로 완성된 사업계획서를 작성해주세요.

원칙:
- 논리적 기승전결 (P→S→M→T)
- 정량 수치 기반
- 심사위원이 5~7분 안에 읽을 수 있는 구조
- 소제목 + 끊어쓰기 활용
- 각 섹션 간 내용이 유기적으로 연결되도록`;

    const userContent = `프로젝트명: ${projectName || "창업 아이템"}

아래 각 섹션별 내용을 통합하여 완성된 사업계획서를 작성해주세요.
각 섹션의 내용을 그대로 쓰되, 전체 흐름이 자연스럽게 연결되도록 보완해주세요.

${sectionsText}

최종 출력:
전체 사업계획서를 마크다운 형식으로 완성해주세요. 
맨 처음에 "# [아이템명] 사업계획서"로 시작하고,
각 섹션을 순서대로 배치하되, P→S→M→T 구조를 유지해주세요.`;

    const message = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 4096,
      system: systemPrompt,
      messages: [{ role: "user", content: userContent }],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      return NextResponse.json(
        { error: "Unexpected response type" },
        { status: 500 }
      );
    }

    return NextResponse.json({ result: content.text });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate report" },
      { status: 500 }
    );
  }
}
