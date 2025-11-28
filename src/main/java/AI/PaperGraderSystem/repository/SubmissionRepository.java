package AI.PaperGraderSystem.repository;

import AI.PaperGraderSystem.model.Exam;
import AI.PaperGraderSystem.model.Submission;
import AI.PaperGraderSystem.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SubmissionRepository extends JpaRepository<Submission, Long> {
    List<Submission> findByExam(Exam exam);

    Optional<Submission> findByExamAndStudent(Exam exam, User student);

    List<Submission> findByStudent(User student);
}
