import unittest
from tempfile import TemporaryDirectory
from pathlib import Path
from scripts.progress import catalog, completed


class ProgressTest(unittest.TestCase):
    def test_complete_requires_all_three_forms_of_evidence(self):
        with TemporaryDirectory() as tmp:
            base = Path(tmp)
            for name in ("src", "tests"):
                (base / name).mkdir()
            checks = base / "tests/Acceptance.md"
            checks.write_text("- [x] example\n- [ ] edge\n")
            (base / "src/.gitkeep").touch()
            self.assertFalse(completed(base))
            (base / "src/main.py").write_text("answer = 42")
            (base / "tests/test.py").write_text("assert 6 * 7 == 42")
            self.assertFalse(completed(base))
            checks.write_text("- [x] example\n- [x] edge\n")
            self.assertTrue(completed(base))
            (base / "tests/test.py").unlink()
            self.assertFalse(completed(base))

    def test_unique_ids(self):
        self.assertEqual(len({row[0] for row in catalog()}), 82)
