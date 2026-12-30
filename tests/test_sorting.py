"""Exercise the D01 JavaScript tests during the existing course checks."""
from pathlib import Path
import subprocess
import unittest


class SortingTest(unittest.TestCase):
    def test_d01(self):
        project = Path(__file__).resolve().parents[1] / "labs/algorithm-playground/sorting-visualizer"
        subprocess.run(["node", "--test", "tests/sort.test.mjs"], cwd=project, check=True)
