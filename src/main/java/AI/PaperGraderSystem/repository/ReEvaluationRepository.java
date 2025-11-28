package AI.PaperGraderSystem.repository;

import AI.PaperGraderSystem.model.ReEvaluationRequest;
import AI.PaperGraderSystem.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReEvaluationRepository extends JpaRepository<ReEvaluationRequest, Long> {
    List<ReEvaluationRequest> findByStatus(ReEvaluationRequest.RequestStatus status);

    long countByStatus(ReEvaluationRequest.RequestStatus status);
}
