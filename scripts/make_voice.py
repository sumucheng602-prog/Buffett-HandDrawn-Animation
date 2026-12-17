import asyncio
from pathlib import Path
import edge_tts

TEXT = (
    "今天我们认识一位投资界极具影响力的人物，沃伦巴菲特。"
    "他出生并成长于美国内布拉斯加州的奥马哈，因此也被称为奥马哈先知。"
    "巴菲特长期坚持价值投资，关注企业真正的经营能力和长期价值。"
    "他强调投资者应该待在自己的能力圈里，理解自己买入的企业。"
    "在价格与价值之间，他重视安全边际；在时间面前，他相信复利的力量。"
    "通过伯克希尔哈撒韦，他把长期持有优秀企业的理念带给了全世界。"
    "当然，投资并非稳赚不赔，任何决策都需要独立判断并承担风险。"
)
async def main():
    path=Path("public/audio/narration.mp3")
    path.parent.mkdir(parents=True,exist_ok=True)
    await edge_tts.Communicate(TEXT,voice="zh-CN-YunxiNeural",rate="-4%").save(str(path))
    print(f"Created {path}")
if __name__=="__main__":
    asyncio.run(main())
